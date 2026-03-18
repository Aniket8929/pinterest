import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const registerUser = async ({ username, email, password }) => {
  if (!username || !email || !password) {
    throw new Error("All fields are required");
  }
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashpassword,
    });

    // ✅ Remove password before returning
    const user = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
    };

    return user;

  } catch (error) {
    console.error("Register Service Error:", error.message);
    throw new Error(error.message || "Register failed");
  }
};

export const loginUser = async ({ email, password }) => {
  try {

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      throw new Error("Invalid email or password");
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordMatch) {
      throw new Error("Invalid email or password");
    }

    const user = {
      _id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
    };

    return user;

  } catch (error) {
    console.log("login service error", error.message);
    throw new Error(error.message || "Login failed");
  }
};