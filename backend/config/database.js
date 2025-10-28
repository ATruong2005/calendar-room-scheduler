import pg from "pg";
import dotenv from "dotenv";

const { Pool } = pg;

dotenv.config();

//Connection Pool

const pool = new Pool ({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
});

pool.connect((error, client, release) => {
  if (error) {
    console.error("Error connecting to the database: ",error.stack)
  } else {
    console.log("Database connected success!");
    release();
  }
});

export default pool;