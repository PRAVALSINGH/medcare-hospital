
import api from "../../../services/api";

// Get all doctors
export const getAllDoctors = async () => {
  const response = await api.get("/doctors/list");

  return response.data;
};

// Get doctor profile
export const getDoctorProfile = async (doctorId) => {
  const response = await api.get(
    `/doctors/profile/${doctorId}`
  );

  return response.data;
};

// Get doctor's appointments
export const getDoctorAppointments = async (doctorId) => {
  const response = await api.get(
    `/appointments/doctor/${doctorId}`
  );

  return response.data;
};

// Update appointment status
export const updateAppointmentStatus = async (
  appointmentId,
  status
) => {
  const response = await api.patch(
    `/appointments/status/${appointmentId}`,
    { status }
  );

  return response.data;
};

// Update doctor profile
export const updateDoctorProfile = async (
  doctorId,
  profileData
) => {
  const response = await api.put(
    `/doctors/profile/${doctorId}`,
    profileData
  );

  return response.data;
};
