import { Router } from "express";
import {
  createPin,
  deletePin,
  getPin,
  getPins,
  getSimilarPins,
} from "../controllers/pins.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
import authmidllware from "../middlewares/auth.middleware.js";
import Pin from "../models/pin.model.js";
const router = Router();

router.get("/mypin", authmidllware, async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const mypins = await Pin.find({ user: userId });

    res.status(200).json(mypins);
  } catch (error) {
    console.error("Fetch my pins error:", error);
    res.status(500).json({ message: "Failed to fetch pins" });
  }
});
router.get("/all", getPins);
router.get("/:id", getPin);
router.get("/similar/:id", getSimilarPins);
router.post("/pin", authmidllware, upload.single("image"), createPin);
router.delete("/pin/:id", authmidllware, deletePin);
export default router;
