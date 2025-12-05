import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// Create product (POST /api/products)
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Get all products (GET /api/products)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ product_id: 1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update product (PATCH /api/products/:product_id)
router.patch("/:product_id", async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { product_id: req.params.product_id },
      req.body,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete product (DELETE /api/products/:product_id)
router.delete("/:product_id", async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ product_id: req.params.product_id });

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.json({
      success: true,
      message: "Product deleted successfully",
      product
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
