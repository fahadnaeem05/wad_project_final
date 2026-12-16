require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./models/mongodb");
const pageRoutes = require("./routes/pageRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/", pageRoutes);
app.use("/api", productRoutes);

// Errors
app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use((error, req, res, next) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({ error: Object.values(error.errors)[0].message });
  }
  console.error(error);
  res.status(500).json({ error: "Server error." });
});

connectDB()
  .then(() => {
    console.log("MongoDB Atlas connected");
    app.listen(PORT, () => console.log(`Nike Sport running at http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
