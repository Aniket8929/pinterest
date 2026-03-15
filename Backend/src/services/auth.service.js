import User from "../models/user.model.js";
import bcrypt from "bcrypt";
export const registerUser = async ({ username, email, password }) => {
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
    return newUser;
  } catch (error) {
    console.error("Register Service Error:", error);
    throw error;
  }
};

export const loginUser = async ({ email, password }) => {
  try {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      throw new Error("User not found");
    }
    const isPasswordMatch = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!isPasswordMatch) {
      throw new Error("Invalid password");
    }
    const user = {
      _id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
    };
    return user;
  } catch (error) {
    console.log("login service error", error);
    throw error;
  }
};
