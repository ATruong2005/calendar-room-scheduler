import express from "express";
import { createEvent, getAllEvent, deleteEvent, updateEvent } from "../controllers/eventController.js";
import { verifyToken } from "../middleware/authMiddle.js";
 
const router = express.Router();

router.post("/create", verifyToken, createEvent);
router.get("/get", verifyToken, getAllEvent);
router.put("/update/:eventId", verifyToken ,updateEvent);
router.delete("/delete/:eventId", verifyToken, deleteEvent);

//If the user does not have an account and click "Guest Login"
router.get("/public", getAllEvent);

export default router;
