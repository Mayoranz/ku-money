import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import connectDB from "./config/db.js";
import cors from "cors";

// Load environment variables
// buat ngambil variabel dari .env
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json()); // middleware untuk parsing JSON

app.use('/api/auth', authRoutes);

export default app;