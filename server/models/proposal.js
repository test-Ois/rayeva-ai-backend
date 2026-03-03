const mongoose = require("mongoose");

const ProposalSchema = new mongoose.Schema(
  {
    client_name: String,
    budget_limit: Number,

    recommended_products: [
      {
        name: String,
        quantity: Number,
        unit_price: Number,
      },
    ],

    budget_allocation: {
      product_cost: Number,
      logistics: Number,
      packaging: Number,
      contingency: Number,
    },

    cost_breakdown: {
      total_estimated_cost: Number,
      remaining_budget: Number,
    },

    impact_positioning: String,

    ai_logs: {
      prompt: String,
      response: String,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Proposal ||
  mongoose.model("Proposal", ProposalSchema);