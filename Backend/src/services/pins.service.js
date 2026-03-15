import Pin from "../models/pin.model.js";

// GET ALL PINS
export const getdata = async () => {
  try {
    const pins = await Pin.find().sort({ createdAt: -1 });

    return pins;
  } catch (error) {
    console.error("Fetch pins error:", error);
    throw new Error("Failed to fetch pins");
  }
};

// CREATE PIN
export const createPinService = async ({ title, description, image, userId }) => {
  try {
    const newPin = await Pin.create({
      title,
      description,
      image,
      user: userId,
    });
    return newPin;
  } catch (error) {
    console.error("Create pin error:", error);
    throw new Error("Failed to create pin");
  }
};
// GET SINGLE PIN
export const getsinglePin = async (id) => {
  if (!id) {
    throw new Error("Pin id is required");
  }

  try {
    const pin = await Pin.findById(id);

    return pin;
  } catch (error) {
    console.error("Fetch single pin error:", error);
    throw new Error("Failed to fetch pin");
  }
};

// DELETE PIN
export const deletePinService = async (id) => {
  if (!id) {
    throw new Error("Pin id is required");
  }

  try {
    const deletedPin = await Pin.findByIdAndDelete(id);

    return deletedPin;
  } catch (error) {
    console.error("Delete pin error:", error);
    throw new Error("Failed to delete pin");
  }
};
