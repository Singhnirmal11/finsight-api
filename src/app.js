const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const authorizeRoles = require("./middleware/roleMiddleware");
const recordRoutes = require("./routes/recordRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();


app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/auth", authRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);



app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FinSight API is running successfully"
  });
});


app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed",
        error: err.message
      });
    }

    res.json({
      success: true,
      message: "Database connected successfully",
      result
    });
  });
});


app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "You accessed a protected route",
    user: req.user
  });
});


app.get("/api/admin", authMiddleware, authorizeRoles("admin"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin"
  });
});


app.get("/api/analyst", authMiddleware, authorizeRoles("admin", "analyst"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Analyst/Admin"
  });
});

module.exports = app;