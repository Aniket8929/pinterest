import { Router } from "express";
import authvalidate from "../middlewares/auth.validate.js";
import { Login, Register, Logout } from "../controllers/auth.controller.js";
import authmidllware from "../middlewares/auth.middleware.js";
const router = Router();
router.post("/login", authvalidate, Login);
router.post("/register", authvalidate, Register);
router.post("/logout", Logout);

router.get("/me", authmidllware, (req, res) => {
  const token = req.session.userId;
  if (!token) {
    return res.status(401).json({ isAuth: false });
  }
  return res.json({ isAuth: true });
});
export default router;
