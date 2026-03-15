import cloudinary from "../config/cloudinary.js";

export const uploadImage = async (filePath) => {
  try {
    const result = await cloudinary.uploader.upload(filePath);
    return result;
  } catch (error) {
    console.log("Cloudinary Upload Error:", error);
    throw error;
  }
};