import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes";

dotenv.config();
const app = express();

// ✅ CORS middleware (place here, before routes)
app.use(cors({
  origin: "https://resort-booking-app-woad.vercel.app" // your Vercel frontend URL
}));

// middlewares
app.use(express.json());

// routes
app.use("/api", bookingRoutes);

// connect DB 
mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
