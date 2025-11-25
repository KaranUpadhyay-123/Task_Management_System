const { Pool } = require("pg")
require("dotenv").config()

// Prefer DATABASE_URL when provided (e.g., production). Otherwise construct
// the connection config from DB_ environment variables used in the project.
const useSsl = process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false

const poolConfig = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: useSsl }
  : {
      host: process.env.DB_HOST || "localhost",
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
      database: process.env.DB_NAME || "postgres",
      user: process.env.DB_USER || process.env.PGUSER,
      // Ensure password is a string if provided. If your password contains
      // special characters such as `#`, wrap it in quotes in your `.env` file:
      // DB_PASSWORD="Shriram28#"
      password: process.env.DB_PASSWORD ? String(process.env.DB_PASSWORD) : process.env.PGPASSWORD,
      ssl: useSsl,
    }

const pool = new Pool(poolConfig)

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err)
})

module.exports = pool
