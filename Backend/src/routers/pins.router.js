import { Router } from "express";
import {
  createPin,
  deletePin,
  getPin,
  getPins,
} from "../controllers/pins.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
const router = Router();

router.get("/", getPins);
router.post("/pin", upload.single("image"), createPin);
router.get("/pin/:id", getPin);
router.delete("/pin/:id", deletePin);

export default router;
