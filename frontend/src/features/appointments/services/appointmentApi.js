
import api from "../../../services/api";

// Book Appointment
export const bookAppointment = async (appointmentData) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/appointments/book",
    appointmentData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Get Patient Appointments
export const getPatientAppointments = async (patientId) => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    `/appointments/patient/${patientId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
