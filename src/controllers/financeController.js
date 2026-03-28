const FinancialPlan = require("../models/FinancialPlan");
const User = require("../models/User");
const FinancialPlanningService = require("../services/financialPlanningService");

/**
 * FINANCE CONTROLLER
 * Handles financial planning and analysis
 */
const generateIndividualPlan = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Generate financial plan using AI agents
    const financialPlan = FinancialPlanningService.generateIndividualPlan({
      name: user.name,
      income: user.income,
      monthlyExpenses: user.monthlyExpenses,
      rent: user.rent,
      assets: user.assets,
      liabilities: user.liabilities,
      riskProfile: user.riskProfile,
      goals: user.goals || [],
      age: 35, // Default age for demo
    });

    // Save plan to database
    const newPlan = new FinancialPlan({
      userId: userId,
      planType: "individual",
      summary: financialPlan.summary,
      taxSavings: financialPlan.taxSavings,
      hraStrategy: {
        whoClaimsHRA: user.name,
        rentAmount: user.rent,
      },
      sipPlan: financialPlan.sipPlan,
      insurance: financialPlan.insurance,
      goals: financialPlan.goals,
      emergencyFund: financialPlan.emergencyFund,
      budgetAllocation: financialPlan.budgetAllocation,
      netWorth: financialPlan.netWorth,
    });

    await newPlan.save();

    // Add to user's financial plans history
    user.financialPlans.push({
      date: new Date(),
      planType: "individual",
      result: financialPlan,
    });
    await user.save();

    res.status(200).json({
      success: true,
      message: "Individual financial plan generated successfully",
      data: {
        planId: newPlan._id,
        ...financialPlan,
        createdAt: newPlan.createdAt,
      },
    });
  } catch (error) {
    console.error("Generate plan error:", error);
    res.status(500).json({
      success: false,
      message: "Error generating financial plan",
      error: error.message,
    });
  }
};

const generateCouplePlan = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user || !user.partnerId) {
      return res.status(400).json({
        success: false,
        message: "User not found or not linked to a partner",
      });
    }

    const partner = await User.findById(user.partnerId);

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: "Partner not found",
      });
    }

    // Prepare data
    const partner1Data = {
      name: user.name,
      income: user.income,
      monthlyExpenses: user.monthlyExpenses,
      rent: user.rent,
      assets: user.assets,
      liabilities: user.liabilities,
      riskProfile: user.riskProfile,
      goals: user.goals || [],
      age: 35,
    };

    const partner2Data = {
      name: partner.name,
      income: partner.income,
      monthlyExpenses: partner.monthlyExpenses,
      rent: partner.rent,
      assets: partner.assets,
      liabilities: partner.liabilities,
      riskProfile: partner.riskProfile,
      goals: partner.goals || [],
      age: 35,
    };

    // Generate couple's financial plan
    const couplePlan = FinancialPlanningService.generateCouplePlan(
      partner1Data,
      partner2Data
    );

    // Save plan to database
    const newPlan = new FinancialPlan({
      userId: userId,
      partnerId: partner._id,
      planType: "couple",
      summary: couplePlan.summary,
      taxSavings: couplePlan.taxSavings,
      hraStrategy: couplePlan.hraStrategy.strategy,
      sipPlan: couplePlan.sipPlan,
      insurance: couplePlan.insurance,
      goals: couplePlan.sharedGoals,
      netWorth: couplePlan.netWorth,
    });

    await newPlan.save();

    // Add to both users' history
    user.financialPlans.push({
      date: new Date(),
      planType: "couple",
      result: couplePlan,
    });
    await user.save();

    partner.financialPlans.push({
      date: new Date(),
      planType: "couple",
      result: couplePlan,
    });
    await partner.save();

    res.status(200).json({
      success: true,
      message: "Couple financial plan generated successfully",
      data: {
        planId: newPlan._id,
        ...couplePlan,
        createdAt: newPlan.createdAt,
      },
    });
  } catch (error) {
    console.error("Generate couple plan error:", error);
    res.status(500).json({
      success: false,
      message: "Error generating couple plan",
      error: error.message,
    });
  }
};

const getPlanHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const plans = await FinancialPlan.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: plans,
    });
  } catch (error) {
    console.error("Get plan history error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching plan history",
      error: error.message,
    });
  }
};

const getPlanById = async (req, res) => {
  try {
    const { planId } = req.params;
    const plan = await FinancialPlan.findById(planId);

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Plan not found",
      });
    }

    res.status(200).json({
      success: true,
      data: plan,
    });
  } catch (error) {
    console.error("Get plan error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching plan",
      error: error.message,
    });
  }
};

module.exports = {
  generateIndividualPlan,
  generateCouplePlan,
  getPlanHistory,
  getPlanById,
};
