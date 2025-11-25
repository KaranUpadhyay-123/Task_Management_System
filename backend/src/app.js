const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
require("express-async-errors")

const authRoutes = require("./routes/auth")
const taskRoutes = require("./routes/tasks")
const adminRoutes = require("./routes/admin")
const { errorHandler } = require("./middleware/errorHandler")
const swaggerUI = require("swagger-ui-express")
const swaggerJsdoc = require("swagger-jsdoc")

const app = express()

// Middleware
app.use(helmet())
app.use(
  cors({
    origin: process.env.NODE_ENV === "production" ? "https://yourdomain.com" : "http://localhost:3000",
    credentials: true,
  }),
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Swagger Documentation
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Management REST API",
      version: "1.0.0",
      description: "Professional REST API with JWT Authentication & Role-Based Access",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}`,
        description: "Development Server",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
}

const swaggerSpec = swaggerJsdoc(swaggerOptions)
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec))

// Routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/tasks", taskRoutes)
app.use("/api/v1/admin", adminRoutes)

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Error handling
app.use(errorHandler)

module.exports = app
