import api from "./api";

export const registerUser = async (userData) => {
  try {
    const response = await api.post("/api/auth/register", userData);
    return response.data;
  } catch (error) {
    console.error("Error registering user: ", error);
    throw error; 
  }
};

export const loginUser = async (creds) => {
  try {
    const response = await api.post("/api/auth/login", creds);
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
    }
  return response.data;

  } catch (error) {
    console.error("Error loggin in: ", error);
  }
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};