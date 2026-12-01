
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
      password,
      specialization,
      experience,
      profileImage,
      qualification,
      phone,
      about,
      consultationFee,
      department,
      availableDays,
      availableTime,
      status
    } = req.body;

    // Required fields validation
    if (!name || !email || !password || !specialization || experience === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check existing doctor
    const existingDoctor = await Doctor.findOne({
      email: normalizedEmail
    });

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Create doctor
    // Password hashing will happen automatically in doctor.model.js
    const newDoctor = await Doctor.create({
      name,
      email: normalizedEmail,
      password,
      specialization,
      experience,
      profileImage: profileImage || "",
      qualification: qualification || "",
      phone: phone || "",
      about: about || "",
      consultationFee: consultationFee ?? 0,
      department: department || "",
      availableDays: availableDays || [],
      availableTime: availableTime || "",
      status: status || "active"
    });

    // Invalidate Redis cache
    try {
      await redis.del("doctors:list");
      console.log("Redis: Doctor list cache invalidated");
    } catch (redisError) {
      console.error("Redis Cache Error:", redisError.message);
    }

    // Send welcome email
    const emailMessage = `
      <h1>Welcome to MedCare, Dr. ${name}</h1>
      <p>Your doctor account has been created successfully.</p>
      <p>You can login using your registered email and password.</p>
    `;

    try {
      await sendEmail({
        email: normalizedEmail,
        subject: "MedCare Hospital - Welcome",
        message: emailMessage
      });
    } catch (emailError) {
      console.error("Doctor welcome email failed:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      data: {
        id: newDoctor._id,
        name: newDoctor.name,
        email: newDoctor.email,
        specialization: newDoctor.specialization,
        experience: newDoctor.experience,
        qualification: newDoctor.qualification,
        phone: newDoctor.phone,
        consultationFee: newDoctor.consultationFee,
        department: newDoctor.department,
        status: newDoctor.status,
        role: newDoctor.role
      }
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
