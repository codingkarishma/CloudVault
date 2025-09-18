const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const filesRouter = require("./routes/files");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api", filesRouter);

// Health check
app.get("/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`🚀 CloudVault running on port ${PORT}`));
