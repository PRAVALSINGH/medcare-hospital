const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const doctorSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  specialization: {
    type: String,
    required: true
  },

  experience: {
    type: Number,
    required: true
  },

  profileImage: {
    type: String,
    default: ''
  },

  qualification: {
    type: String,
    default: ''
  },

  phone: {
    type: String,
    default: ''
  },

  about: {
    type: String,
    default: ''
  },

  consultationFee: {
    type: Number,
    default: 0
  },

  department: {
    type: String,
    default: ''
  },

  availableDays: {
    type: [String],
    default: []
  },

  availableTime: {
    type: String,
    default: ''
  },

  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },

  role: {
    type: String,
    default: 'doctor'
  }

}, { timestamps: true });


// Password Hashing
doctorSchema.pre('save', async function() {

  if (!this.isModified('password')) return;

  this.password = await bcrypt.hash(this.password, 10);

});


// Password Compare
doctorSchema.methods.comparePassword = async function(enteredPassword) {

  return await bcrypt.compare(
    enteredPassword,
    this.password
  );

};


module.exports = mongoose.model('Doctor', doctorSchema);