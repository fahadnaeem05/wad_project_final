const express = require("express");
const mongoose = require("mongoose");
const controller = require("../controllers/productController");
const router = express.Router();

// Reject malformed IDs once, for every route that has :id
router.param("id", (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(400).json({ error: "Invalid product ID." })
);

// Products
router.get("/products", controller.getProducts);
router.get("/products/:id", controller.getProduct);
router.post("/products", controller.createProduct);
router.put("/products/:id", controller.updateProduct);
router.delete("/products/:id", controller.deleteProduct);

// Feedback
router.post("/feedback", controller.createFeedback);
router.get("/feedback", controller.getFeedback);

module.exports = router;
