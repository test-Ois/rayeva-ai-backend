const { generateAIResponse } = require("./aiService");

const generateB2BProposal = async (clientName, budgetLimit) => {
  const prompt = `
You are a sustainable B2B ecommerce strategy AI.

Return ONLY valid JSON in this format:

{
  "recommended_products": [
    { "name": "", "quantity": 0, "unit_price": 0 }
  ],
  "budget_allocation": {
    "product_cost": 0,
    "logistics": 0,
    "packaging": 0,
    "contingency": 0
  },
  "cost_breakdown": {
    "total_estimated_cost": 0,
    "remaining_budget": 0
  },
  "impact_positioning": ""
}

Client Name: ${clientName}
Budget Limit: ${budgetLimit}

Ensure total_estimated_cost does NOT exceed budget limit.
`;

  const aiResult = await generateAIResponse(prompt);

  const cleaned = aiResult
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);

  if (!jsonMatch) {
    throw new Error("Invalid JSON from AI");
  }

  return JSON.parse(jsonMatch[0]);
};

module.exports = { generateB2BProposal };