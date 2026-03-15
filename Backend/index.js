import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import dns from "dns";
import connectToDb from "./src/config/db.js";
import authRouter from "./src/routers/auth.router.js";
import pinRouter from "./src/routers/pins.router.js";
import authmiddleware from "./src/middlewares/Auth.middleware.js";
dotenv.config();

dns.setServers(["1.1.1.1", "8.8.8.8"]);
const App = express();
App.use(express.json());
App.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3000;
await connectToDb();
App.get("/", (req, res) => {
  res.send("Hello from server");
});
App.use(
  session({
    secret: "123",
    resave: false,
    saveUninitialized: false,
  }),
);
App.use("/api/auth", authRouter);

App.use("/api/pins", authmiddleware, pinRouter);
App.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
