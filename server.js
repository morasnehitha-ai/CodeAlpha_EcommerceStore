const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();
console.log("MONGO_URI =", 
  process.env.MONGO_URI);

const app = express();

const productRoutes = require("./routes/productRoutes");

app.use(express.json());
app.use("/api/products", productRoutes);

app.get("/test", (req, res) => {
  res.send("API WORKING");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Error:", err.message));

app.get("/", (req, res) => {
  res.send("CodeAlpha E-Commerce Backend Running Successfully!");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});