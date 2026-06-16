import { API } from "./authServices";

// DOCTORS
export const getDoctors = async () => {
  try {
    const res = await API.get("/doctors");
    return res.data.data; 
  } catch (error) {
    console.log("Error fetching doctors:", error);
    throw error;
  }
};

// PATIENTS
export const getPatients = async () => {
  try {
    const res = await API.get("/patients");
    console.log(res.data.data)
    return res.data.data
    
  } catch (error) {
    console.log("Error fetching patients:", error);
    throw error;
  }
};