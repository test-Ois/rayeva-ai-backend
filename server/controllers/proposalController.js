const Proposal = require("../models/proposal");
const { generateB2BProposal } = require("../services/impactService");

// 🔹 CREATE PROPOSAL
const createProposal = async (req, res) => {
  try {
    const { client_name, budget_limit } = req.body;

    if (!client_name || !budget_limit) {
      return res.status(400).json({
        success: false,
        message: "Client name and budget limit required",
      });
    }

    if (budget_limit <= 0) {
      return res.status(400).json({
        success: false,
        message: "Budget must be greater than 0",
      });
    }

    const proposalData = await generateB2BProposal(
      client_name,
      budget_limit
    );

    // 🔥 SAFETY CHECKS
    if (
      !proposalData.cost_breakdown ||
      typeof proposalData.cost_breakdown.total_estimated_cost !== "number"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid cost structure returned by AI",
      });
    }

    if (proposalData.cost_breakdown.total_estimated_cost > budget_limit) {
      return res.status(400).json({
        success: false,
        message: "AI exceeded budget limit",
      });
    }

    const proposal = await Proposal.create({
      client_name,
      budget_limit,
      ...proposalData,
      ai_logs: {
        prompt: `Client: ${client_name}, Budget: ${budget_limit}`,
        response: JSON.stringify(proposalData),
      },
    });

    res.status(201).json({
      success: true,
      data: proposal,
    });

  } catch (error) {
    console.error("B2B PROPOSAL ERROR:", error.message);
    res.status(500).json({
      success: false,
      message: "Proposal generation failed",
    });
  }
};

// 🔹 GET ALL PROPOSALS
const getAllProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: proposals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch proposals",
    });
  }
};

module.exports = { createProposal, getAllProposals };