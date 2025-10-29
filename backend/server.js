import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import pool from "./config/database.js";
import userRoute from "./routes/userRoutes.js";
import eventRoute from "./routes/eventRoutes.js";

const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}

const app = express();
app.use(cors(corsOptions))
app.use(express.json());

app.get("/api/test", async (req, res) => {
  try {
    const call = await pool.query("SELECT NOW()");
    res.json({
      message: "Database connection success!",
      timestamp: call.rows[0],
    });
  } catch (error) {
    console.error("Query Error", error);
    res.status(500).json({ error: "Database connection fail" });
  }
});

app.use("/api/auth", userRoute);
app.use("/api/event", eventRoute);

const PORT = process.env.PORT || 8080;
app.listen(PORT, "0.0.0.0" , () => {
  console.log(`Server started on port ${PORT}`);
  console.log(`Listening on 0.0.0.0: ${PORT}`);
});