import pool from "../config/database.js";

const createEvent = async (req,res) => {
  try {
    const { teamName, startTime, endTime, color, matchType } = req.body;
    const userId = req.userId;

    const query = "INSERT INTO events (user_id, team_name, start_time, end_time, color, match_type, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) RETURNING user_id, team_name, start_time, end_time, color, match_type, created_at, updated_at";
    const result = await pool.query(query, [userId, teamName, startTime, endTime, color, matchType]);

    //For now only show the first row for debug purpose, add so that it shows the row being added into.
    res.status(201).json({ message: "Event added success", event: result.rows[0] });
  } catch (error) {
    console.error("Event error: ", error);
  }
}

const getAllEvent = async (req,res) => {
  try {
    const userId = req.userId;

    const query = "SELECT * FROM events WHERE user_id = $1 ORDER BY start_time DESC"
    const result = await pool.query(query, [userId]);

    res.status(201).json({ message: "Grabbed all events success", event: result.rows });
  } catch (error) {
    console.error("Failed to retrieve events", error);
  } 
}

const updateEvent = async (req,res) => {
  try {
  const eventId = req.params.eventId;
  const userId = req.userId;
  const { teamName, startTime, endTime, color, matchType } = req.body;

  const query = "UPDATE events SET team_name = $1, start_time = $2, end_time = $3, color = $4, match_type = $5, updated_at = CURRENT_TIMESTAMP WHERE event_id = $6 AND user_id = $7 RETURNING * ";
  const result = await pool.query(query, [teamName, startTime, endTime, color, matchType, eventId, userId]);

  if (result.rows[0] > 0) {
    res.status(201).json({ message: "Event updated success", event: result.rows[0] });
  } else if (result.rows[0] === 0) {
    res.status(404).json({ message: "Event not found or does not belong to user" });
  }
  } catch (error) {
    console.error("Failed to update event: ", error);
  }
}

const deleteEvent = async (req,res) => {
  try {
    const userId = req.userId;
    const eventId = req.params.eventId;

    const query = "DELETE FROM events WHERE user_id = $1 AND event_id = $2";
    const result = await pool.query(query, [userId, eventId]);

    if (result.rowCount === 0 ) {
      res.status(404).json({ message: "Event Not Found" });
    } else if (result.rowCount === 1) {
      res.status(200).json({ message:"Event deleted success" });
    }
  } catch (error) {
    console.error("Failed to delete", error);
     res.status(500).json({ message: "Server error" });
  }
}

export { createEvent, getAllEvent, deleteEvent, updateEvent };