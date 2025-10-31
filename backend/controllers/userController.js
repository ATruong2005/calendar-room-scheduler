import pool from "../config/database.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const registerUser = async (req,res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = "INSERT INTO users (username, email, password_hash, created_at) VALUES ($1, $2, $3, CURRENT_TIMESTAMP) RETURNING user_id, username, email, created_at";
    const result = await pool.query(query, [username, email, hashedPassword]);

    //replace the result.rows[] to show the row that had been added.
    res.status(201).json({ message: "User added success", user: result.rows[0] });
  } catch (error) {
    console.error("Register Error: ", error);
    if (error === "23505") {
      res.status(409).json({ error: "Username or email already exists" });
    } else {
      res.status(500).json({ error: "Server error during register" });
    }
  }
}

const loginUser = async (req,res) => {
  try {
    const { username, password } = req.body;

    const query = "SELECT * FROM users WHERE username = $1";
    const result = await pool.query(query, [username]);

    //Check to see if user exists
    if (result.rows.length === 0) {
      res.status(401).json({ error: "Invalid Credentials" });
      return;
    }

    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (validPassword) {
      const token = jwt.sign({ userId: user.user_id, username: user.username }, process.env.JWT_KEY, { expiresIn: "24h" });
      res.status(200).json({ message: "Login Success", token: token, user: { userId: user.user_id, username: user.username } });
    } else {
      res.status(401).json({ error: "Invalid Password" })
    }

  } catch (error) {
    console.error("Error with Login", error);
  }
}

const logoutUser = () => {
  localStorage.removeItem('token');
}

export { registerUser, loginUser };