import express from "express";
import cors from "cors";
import pool from "./config/database.js";
import userRoute from "./routes/userRoutes.js";
import eventRoute from "./routes/eventRoutes.js";

const corsOptions = {
  origin: "http://localhost:5173"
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

app.listen(8080, () => {
  console.log("Server started on port 8080");
})