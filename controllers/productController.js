const Product = require("../models/productModel");
const Feedback = require("../models/feedbackModel");

// Sends async errors to the error handler in server.js
const handle = (fn) => (req, res, next) => fn(req, res).catch(next);
const notFound = (res) => res.status(404).json({ error: "Product not found." });

exports.getProducts = handle(async (req, res) => {
  const filter = req.query.category ? { category: req.query.category } : {};
  res.json(await Product.find(filter).sort({ category: 1, name: 1 }));
});

exports.getProduct = handle(async (req, res) => {
  const product = await Product.findById(req.params.id);
  product ? res.json(product) : notFound(res);
});

exports.createProduct = handle(async (req, res) => {
  res.status(201).json(await Product.create(req.body));
});

exports.updateProduct = handle(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  product ? res.json(product) : notFound(res);
});

exports.deleteProduct = handle(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  product ? res.json({ message: "Product deleted successfully." }) : notFound(res);
});

exports.createFeedback = handle(async (req, res) => {
  res.status(201).json(await Feedback.create(req.body));
});

exports.getFeedback = handle(async (req, res) => {
  res.json(await Feedback.find().sort({ createdAt: -1 }).limit(100));
});
