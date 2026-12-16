const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required."], trim: true },
    email: { type: String, trim: true, default: "" },
    rating: { type: String, required: [true, "Rating is required."] },
    message: { type: String, required: [true, "Feedback is required."], trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
