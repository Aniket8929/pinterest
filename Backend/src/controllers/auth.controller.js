import { registerUser, loginUser } from "../services/auth.service.js";

export const Login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await loginUser({ email, password });
    req.session.userId = user._id;  
    return res.status(200).json({
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    console.log("Login Error:", error.message);
    return res.status(400).json({
      message: error.message,
      data: null,
    });
  }
};
export const Register = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username) {
    return res.status(400).json({
      message: "Username required",
      data: null,
    });
  }
  try {
    const user = await registerUser({ username, email, password });
    return res.status(201).json({
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    console.log("Register Error:", error.message);
    return res.status(400).json({
      message: error.message,
      data: null,
    });
  }
};

export const Logout = (req, res) => {
  return res.status(200).json({
    message: "Logout successful",
  });
};
