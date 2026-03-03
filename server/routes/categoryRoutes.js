const express = require("express");
const {
  categorizeProduct,
  getAllProducts,
  getSingleProduct,
  deleteProduct,
} = require("../controllers/categoryController");

const router = express.Router();

router.post("/", categorizeProduct);
router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);
router.delete("/:id", deleteProduct);

module.exports = router;