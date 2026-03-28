const mongoose = require("mongoose");

const financialPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    partnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    planType: { type: String, enum: ["individual", "couple"], required: true },
    summary: String,
    taxSavings: {
      totalSavings: Number,
      section80C: Number,
      section80D: Number,
      nps: Number,
      hraDeduction: Number,
    },
    hraStrategy: {
      whoClaimsHRA: String,
      rentAmount: Number,
      rentSplit: {
        user1: Number,
        user2: Number,
      },
      maxHRA: Number,
    },
    sipPlan: {
      monthlyInvestment: Number,
      equity: Number,
      debt: Number,
      goldFund: Number,
      allocation: {
        user1Equity: Number,
        user1Debt: Number,
        user2Equity: Number,
        user2Debt: Number,
      },
    },
    insurance: {
      termInsurance: Number,
      healthInsurance: Number,
      recommendations: [String],
    },
    goals: [
      {
        name: String,
        amount: Number,
        years: Number,
        priority: String,
        sipRequired: Number,
      },
    ],
    emergencyFund: {
      recommended: Number,
      currentSavings: Number,
    },
    budgetAllocation: {
      essentials: Number,
      savings: Number,
      discretionary: Number,
    },
    netWorth: {
      totalAssets: Number,
      totalLiabilities: Number,
      netWorth: Number,
    },
    reportPDF: String, // URL if PDF generated
  },
  { timestamps: true }
);

module.exports = mongoose.model("FinancialPlan", financialPlanSchema);
