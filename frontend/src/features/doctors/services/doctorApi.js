import axios from "axios";

const DOCTOR_API_URL = "https://medcare-hospital-nokr.onrender.com/api/v1/api/v1/doctors";
const APPOINTMENT_API_URL = "https://medcare-hospital-nokr.onrender.com/api/v1/appointments";

// Get all doctors
export const getAllDoctors = async () => {
  const response = await axios.get(`${DOCTOR_API_URL}/list`);

  return response.data;
};

// Get doctor profile
export const getDoctorProfile = async (doctorId) => {
  const response = await axios.get(
    `${DOCTOR_API_URL}/profile/${doctorId}`
  );

  return response.data;
};

// Get doctor's appointments
export const getDoctorAppointments = async (doctorId) => {
  const response = await axios.get(
    `${APPOINTMENT_API_URL}/doctor/${doctorId}`
  );

  return response.data;
};

// Update appointment status
export const updateAppointmentStatus = async (
  appointmentId,
  status
) => {
  const response = await axios.patch(
    `${APPOINTMENT_API_URL}/status/${appointmentId}`,
    {
      status,
    }
  );

  return response.data;
};

// Update doctor profile
export const updateDoctorProfile = async (
  doctorId,
  profileData
) => {
  const response = await axios.put(
    `${DOCTOR_API_URL}/profile/${doctorId}`,
    profileData
  );

  return response.data;
};