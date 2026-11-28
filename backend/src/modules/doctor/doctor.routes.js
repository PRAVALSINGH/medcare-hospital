const express = require('express');

const router = express.Router();

const doctorController = require('./doctor.controller');


// Add Doctor
router.post(
  '/add',
  doctorController.addDoctor
);


// Get All Doctors
router.get(
  '/list',
  doctorController.getAllDoctors
);


// Doctor Login
router.post(
  '/login',
  doctorController.loginDoctor
);


// Get Doctor Profile
router.get(
  '/profile/:id',
  doctorController.getDoctorProfile
);


// Update Doctor Profile
router.put(
  '/profile/:id',
  doctorController.updateDoctorProfile
);


module.exports = router;