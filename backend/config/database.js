import pg from "pg";

const { Pool } = pg;


//Connection Pool

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false 
});

pool.connect((error, client, release) => {
  if (error) {
    console.error("Error connecting to the database: ", error.stack)
  } else {
    console.log("Database connected success!");
    release();
  }
});

export default pool;