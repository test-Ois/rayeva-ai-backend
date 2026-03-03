const express = require("express");
const {
  createProposal,
  getAllProposals,
} = require("../controllers/proposalController");

const router = express.Router();

router.post("/", createProposal);
router.get("/", getAllProposals);

module.exports = router;