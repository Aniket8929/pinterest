import { Router } from "express";
import authvalidate from "../middlewares/auth.validate.js";
import { Login, Register, Logout } from "../controllers/auth.controller.js";
const router = Router();

router.post("/login", authvalidate, Login);
router.post("/register", authvalidate,Register);
router.post("/logout", Logout);

export default router;
