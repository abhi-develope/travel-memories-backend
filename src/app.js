const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const memoryRoutes = require("./routes/memory.routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.get("/", (req, res) => {
  res.json({ message: "Travel Memories API is running ✈️" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use("/api/memories", memoryRoutes);

// 404 + central error handler — must stay last, in this order
app.use(notFound);
app.use(errorHandler);

module.exports = app;
