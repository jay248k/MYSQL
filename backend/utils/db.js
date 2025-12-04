import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.URL,
  ssl: { rejectUnauthorized: false }
});

// Test DB connection without query
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Database connected successfully");
    client.release();  // return connection to pool
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  }
};

testConnection();

export default pool;
