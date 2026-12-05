
import api from "../../../services/api";

// Register Patient
export const registerPatient = async (patientData) => {
  const response = await api.post(
    "/patients/register",
    patientData
  );

  return response.data;
};

// Login Patient
export const loginPatient = async (loginData) => {
  const response = await api.post(
    "/patients/login",
    loginData
  );

  return response.data;
};

// Login Doctor
export const loginDoctor = async (loginData) => {
  const response = await api.post(
    "/doctors/login",
    loginData
  );

  return response.data;
};
