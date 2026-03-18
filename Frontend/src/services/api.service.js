import api from "./axios";

export const getPins = async () => {
  try {
    const response = await api.get("/pins/all");
    return response.data;
  } catch (error) {
    console.error("Error fetching pins:", error);
    throw error;
  }
};

export const getPin = async (pinId) => {
  try {
    const response = await api.get(`/pins/${pinId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching pin:", error);
    throw error;
  }
};

export const createPin = async (pinData) => {
  try {
    const response = await api.post("/pins/pin", pinData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create pin");
  }
};

export const getsimilarPins = async (pinId) => {
  try {
    const response = await api.get(`/pins/similar/${pinId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching similar pins:", error);
    throw error;
  }
};

export const deletePin = async (pinId) => {
  try {
    const response = await api.delete(`/pins/${pinId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting pin:", error);
    throw error;
  }
};

export const login = async ({ email, password }) => {
  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });
    return response;
  } catch (error) {
    console.error("Login Error:", error);
    throw new Error(error.response?.data?.message || "Login failed");
  }
};
export const register = async ({ username, email, password }) => {
  try {
    const response = await api.post("/auth/register", {
      username,
      email,
      password,
    });
    return response;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Register failed");
  }
};

export const checkAuth = async () => {
  try {
    const res = await api.get("/auth/me");
    return res.data.isAuth;
  } catch {
    return false;
  }
};
