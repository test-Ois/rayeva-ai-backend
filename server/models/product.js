const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    primary_category: String,
    sub_category: String,
    seo_tags: [String],
    sustainability_filters: [String],
    ai_logs: {
      prompt: String,
      response: String,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);