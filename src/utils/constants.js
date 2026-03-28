// Indian Tax Constants (FY 2024-25)
const TAX_CONSTANTS = {
  SECTION_80C_LIMIT: 150000, // ₹1.5L
  SECTION_80D_LIMIT: 50000, // ₹50k individual, ₹100k for parents
  NPS_LIMIT: 50000, // ₹50k additional from salary
  HRA_PERCENTAGE: 50, // Generally 50% in metro, 40% in non-metro
  EMERGENCY_FUND_MONTHS: 6,
  ANNUAL_INFLATION: 0.07, // 7% inflation
};

// Risk Profiles
const RISK_PROFILES = {
  conservative: {
    equity: 30,
    debt: 60,
    goldFund: 10,
    description: "Low risk, stable returns",
  },
  moderate: {
    equity: 50,
    debt: 40,
    goldFund: 10,
    description: "Balanced approach",
  },
  aggressive: {
    equity: 70,
    debt: 20,
    goldFund: 10,
    description: "High growth potential",
  },
};

// Budget Allocation (50-30-20 rule)
const BUDGET_ALLOCATION = {
  essentials: 50, // Needs (food, rent, utilities)
  savings: 20, // Savings and investments
  discretionary: 30, // Wants (entertainment, dining out)
};

module.exports = {
  TAX_CONSTANTS,
  RISK_PROFILES,
  BUDGET_ALLOCATION,
};
