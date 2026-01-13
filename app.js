const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

/* ======================
   JSON Middleware
====================== */
app.use(express.json());

/* ======================
   LOGGER MIDDLEWARE
====================== */
app.use((req, res, next) => {
  console.log(
    `${req.method} ${req.originalUrl} - ${new Date().toLocaleString()}`
  );
  next();
});

/* ======================
   MongoDB Connection
====================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => {
    console.error("MongoDB Connection Failed");
    process.exit(1);
  });

/* ======================
   ROUTES
====================== */
app.use("/api/books", require("./routes/books"));

/* ======================
   INVALID ROUTE HANDLER
====================== */
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

/* ======================
   GLOBAL ERROR HANDLER
====================== */
app.use((err, req, res, next) => {
  res.status(500).json({
    error: err.message || "Server Error"
  });
});

/* ======================
   SERVER START
====================== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
