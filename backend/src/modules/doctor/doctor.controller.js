
const Doctor = require('./doctor.model');
const sendEmail = require('../../utils/sendEmail');
const generatePassword = require('../../utils/generatePassword');
const redis = require('../../config/redis');

// ADD DOCTOR
exports.addDoctor = async (req, res, next) => {
  try {
    const {
      name,
      email,
      specialization,
      experience
    } = req.body;

    const existingDoctor = await Doctor.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    const tempPassword = generatePassword();

    console.log("-----------------------------------------");
    console.log("🆕 REGISTERING NEW DOCTOR");
    console.log("Email:", email);
    console.log("Generated Plain Password:", tempPassword);
    console.log("-----------------------------------------");

    const newDoctor = await Doctor.create({
      name,
      email: email.toLowerCase().trim(),
      password: tempPassword,
      specialization,
      experience
    });

    // REDIS: Invalidate Doctor List Cache
    try {
      await redis.del('doctors:list');
      console.log(
        'Redis: Doctor list cache invalidated after adding doctor'
      );
    } catch (redisError) {
      console.error(
        'Redis Cache Invalidation Error:',
        redisError.message
      );
    }

    const emailMessage = `
      <h1>Welcome to MedCare, Dr. ${name}</h1>
      <p>Your Login Credentials:</p>
      <ul>
        <li>Email: ${email}</li>
        <li>Temporary Password: ${tempPassword}</li>
      </ul>
    `;

    await sendEmail({
      email: email,
      subject: "MedCare Hospital - Your Login Credentials",
      message: emailMessage
    });

    return res.status(201).json({
      success: true,
      message: "Doctor added and credentials sent to email"
    });

  } catch (error) {
    next(error);
  }
};


// GET ALL DOCTORS WITH REDIS CACHE
exports.getAllDoctors = async (req, res, next) => {
  try {
    const cacheKey = 'doctors:list';

    // Check Redis first
    try {
      const cachedDoctors = await redis.get(cacheKey);

      if (cachedDoctors) {
        console.log('Redis Cache: HIT');
        return res.status(200).json(JSON.parse(cachedDoctors));
      }

      console.log('Redis Cache: MISS');

    } catch (redisError) {
      console.error('Redis read error:', redisError.message);
    }

    // Fetch from MongoDB
    const doctors = await Doctor
      .find()
      .select('-password');

    // Save in Redis (5 minutes)
    try {
      await redis.set(cacheKey, JSON.stringify(doctors), 'EX', 300);
      console.log('Doctors saved in Redis Cache');
    } catch (redisError) {
      console.error('Redis write error:', redisError.message);
    }

    return res.status(200).json(doctors);

  } catch (error) {
    next(error);
  }
};


// DOCTOR LOGIN
exports.loginDoctor = async (req, res, next) => {
  try {
    const {
      email,
      password
    } = req.body;

    console.log("-----------------------------------------");
    console.log("🔑 LOGIN ATTEMPT RECEIVED");
    console.log("Input Email:", email);
    console.log("Input Password:", password);

    const doctor = await Doctor
      .findOne({
        email: email.toLowerCase().trim()
      })
      .select('+password');

    if (!doctor) {
      console.log("❌ RESULT: Doctor not found in Database");
      console.log("-----------------------------------------");

      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password"
      });
    }

    console.log("✅ RESULT: Doctor found in DB");
    console.log("Hashed Password in DB:", doctor.password);

    const isMatch = await doctor.comparePassword(password);

    console.log(
      "Comparison Result (isMatch):",
      isMatch
    );

    if (!isMatch) {
      console.log("❌ RESULT: Password Mismatch");
      console.log("-----------------------------------------");

      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password"
      });
    }

    console.log("🚀 RESULT: Login Successful!");
    console.log("-----------------------------------------");

    return res.status(200).json({
      success: true,
      user: {
        id: doctor._id,
        name: doctor.name,
        role: doctor.role || "doctor",
        email: doctor.email
      }
    });

  } catch (error) {
    console.log(
      "💥 CRITICAL ERROR during login:",
      error.message
    );

    next(error);
  }
};


// GET DOCTOR PROFILE
exports.getDoctorProfile = async (req, res, next) => {
  try {
    const doctorId = req.params.id;

    const doctor = await Doctor
      .findById(doctorId)
      .select('-password');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found"
      });
    }

    return res.status(200).json({
      success: true,
      doctor
    });

  } catch (error) {
    next(error);
  }
};


// UPDATE DOCTOR PROFILE
exports.updateDoctorProfile = async (req, res, next) => {
  try {
    const doctorId = req.params.id;

    const {
      name,
      specialization,
      experience,
      profileImage,
      qualification,
      phone,
      about,
      consultationFee,
      department,
      availableDays,
      availableTime
    } = req.body;

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      doctorId,
      {
        name,
        specialization,
        experience,
        profileImage,
        qualification,
        phone,
        about,
        consultationFee,
        department,
        availableDays,
        availableTime
      },
      {
        new: true,
        runValidators: true
      }
    ).select('-password');

    if (!updatedDoctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found"
      });
    }

    // REDIS: Invalidate Doctor List Cache
    try {
      await redis.del('doctors:list');
      console.log(
        'Redis: Doctor list cache invalidated after profile update'
      );
    } catch (redisError) {
      console.error(
        'Redis Cache Invalidation Error:',
        redisError.message
      );
    }

    return res.status(200).json({
      success: true,
      message: "Doctor profile updated successfully",
      doctor: updatedDoctor
    });

  } catch (error) {
    next(error);
  }
};
