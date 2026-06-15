const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


// CREATE product
router.post("/add", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json(err.message);
  }
});


// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json(err.message);
  }
});


// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json("Product deleted");
  } catch (err) {
    res.status(500).json(err.message);
  }
});

module.exports = router;