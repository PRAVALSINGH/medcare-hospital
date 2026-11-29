import axios from "axios";

const PATIENT_API_URL = "https://medcare-hospital-nokr.onrender.com/api/v1/patients";
const DOCTOR_API_URL = "https://medcare-hospital-nokr.onrender.com/api/v1/doctors";

export const registerPatient = async (patientData) => {
  const response = await axios.post(
    `${PATIENT_API_URL}/register`,
    patientData
  );

  return response.data;
};

export const loginPatient = async (loginData) => {
  const response = await axios.post(
    `${PATIENT_API_URL}/login`,
    loginData
  );

  return response.data;
};

export const loginDoctor = async (loginData) => {
  const response = await axios.post(
    `${DOCTOR_API_URL}/login`,
    loginData
  );

  return response.data;
};

