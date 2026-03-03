const Product = require("../models/product");
const { generateAIResponse } = require("../services/aiService");

// 🔥 CREATE PRODUCT WITH AI
const categorizeProduct = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const prompt = `
You are a sustainable ecommerce AI.

Return ONLY valid JSON.
Do not add explanation.
Do not use markdown.
No text before or after JSON.

Format:
{
  "primary_category": "",
  "sub_category": "",
  "seo_tags": [],
  "sustainability_filters": []
}

Product:
Title: ${title}
Description: ${description}
`;

    const aiResult = await generateAIResponse(prompt);

    const cleaned = aiResult
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("AI did not return valid JSON");
    }

    const parsed = JSON.parse(jsonMatch[0]);

    const product = await Product.create({
      title,
      description,
      ...parsed,
      ai_logs: {
        prompt,
        response: aiResult,
      },
    });

    res.status(201).json(product);

  } catch (error) {
    console.error("CATEGORY ERROR:", error.message);
    res.status(500).json({ message: "AI categorization failed" });
  }
};

// 🔥 GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// 🔥 GET SINGLE PRODUCT BY ID
const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({ message: "Error fetching product" });
  }
};

// 🔥 DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};

module.exports = {
  categorizeProduct,
  getAllProducts,
  getSingleProduct,
  deleteProduct,
};