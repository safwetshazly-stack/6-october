require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const helmet = require("helmet")
const cors = require("cors")
const rateLimit = require("express-rate-limit")
const compression = require("compression")
const morgan = require("morgan")
const http = require("http")
const socketIO = require("socket.io")

// Import routes
const authRoutes = require("./routes/auth")
const heroRoutes = require("./routes/heroes")
const bookRoutes = require("./routes/book")
const analyticsRoutes = require("./routes/analytics")
const userRoutes = require("./routes/users")

// Import middleware
const { errorHandler } = require("./middleware/errorHandler")
const { advancedSecurity } = require("./middleware/security")

const app = express()
const server = http.createServer(app)
const io = socketIO(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  },
})

// Security middleware
advancedSecurity(app)
app.use(compression())
app.use(morgan("combined"))
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: "Too many requests from this IP",
})

app.use("/api/", apiLimiter)

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/heroes", heroRoutes)
app.use("/api/book", bookRoutes)
app.use("/api/analytics", analyticsRoutes)
app.use("/api/users", userRoutes)

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Socket.IO events
io.on("connection", (socket) => {
  console.log("New client connected:", socket.id)

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id)
  })
})

// Error handling
app.use(errorHandler)

// Database connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err))

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

module.exports = { app, io }
