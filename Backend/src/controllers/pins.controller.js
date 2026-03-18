import {
  getdata,
  getsinglePin,
  createPinService,
  deletePinService,
} from "../services/pins.service.js";

import { uploadImage } from "../services/cloudinary.service.js";
import Pin from "../models/pin.model.js";

// GET ALL PINS
export const getPins = async (req, res) => {
  try {
    const pins = await getdata();

    if (!pins || pins.length === 0) {
      return res.status(404).json({
        message: "No pins found",
        data: [],
      });
    }

    return res.status(200).json({
      message: "Pins fetched successfully",
      data: pins,
    });
  } catch (error) {
    console.error("Fetch error:", error);

    return res.status(500).json({
      message: "Internal server error",
      data: null,
    });
  }
};

// GET SINGLE PIN
export const getPin = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      message: "Pin id is required",
    });
  }
  try {
    const pin = await getsinglePin(id);
    if (!pin) {
      return res.status(404).json({
        message: "Pin not found",
        data: null,
      });
    }
    return res.status(200).json({
      message: "Pin fetched successfully",
      data: pin,
    });
  } catch (error) {
    console.error("Fetch error:", error);
    return res.status(500).json({
      message: "Internal server error",
      data: null,
    });
  }
};

// get SimilarPins
export const getSimilarPins = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      message: "Pin id is required",
    });
  }
  try {
    const currentPin = await Pin.findById(id);

    if (!currentPin) {
      return res.status(404).json({ message: "Pin not found" });
    }
    const pins = await Pin.find({
      _id: { $ne: id },
      title: { $regex: currentPin.title, $options: "i" },
    })
      .limit(10)
      .lean();
    return res.status(200).json({
      message: "Pins fetched successfully",
      data: pins,
    });

  } catch (error) {
    console.error("Fetch error:", error);
    return res.status(500).json({
      message: "Server error",
      data: null,
    });
  }
};

// CREATE PIN
export const createPin = async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required",
    });
  }

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }
    const result = await uploadImage(req.file.path);
    const pin = await createPinService({
      title,
      description,
      image: result.secure_url,
      userId: req.user._id,
    });

    return res.status(201).json({
      message: "Pin created successfully",
      data: pin,
    });
  } catch (error) {
    console.error("Create error:", error);

    return res.status(500).json({
      message: "Internal server error",
      data: null,
    });
  }
};

// DELETE PIN
export const deletePin = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "Pin id is required",
    });
  }

  try {
    const deletedPin = await deletePinService(id);

    if (!deletedPin) {
      return res.status(404).json({
        message: "Pin not found",
      });
    }

    return res.status(200).json({
      message: "Pin deleted successfully",
      data: deletedPin,
    });
  } catch (error) {
    console.error("Delete error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
