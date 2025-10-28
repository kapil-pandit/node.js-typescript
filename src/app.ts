import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import { AppDataSource } from "./data-source";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

AppDataSource.initialize()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("DB Connection Error:", err));

export default app;
