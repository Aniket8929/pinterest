import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import cors from "cors";
import connectToDb from "./src/config/db.js";
import authRouter from "./src/routers/auth.router.js";
import pinRouter from "./src/routers/pins.router.js";
import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config();
const App = express();
const PORT = process.env.PORT || 5001;
App.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
App.use(express.json());
App.use(express.urlencoded({ extended: true }));
App.use(
  session({
    secret: process.env.session_SECRET,
    resave: false,
    saveUninitialized: false,
    credentials: true,
  })
);
App.get("/", (req, res) => {
  res.send("Hello from server");
});
App.use("/api/auth", authRouter);
App.use("/api/pins", pinRouter);
const startServer = async () => {
  try {
    await connectToDb();
    App.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server error:", error);
  }
};
startServer();