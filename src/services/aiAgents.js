const { TAX_CONSTANTS, RISK_PROFILES, BUDGET_ALLOCATION } = require("../utils/constants");

/**
 * FINANCE PLANNER AGENT
 * Handles budgeting, emergency fund, and goal planning
 */
class FinancePlannerAgent {
  static analyzeBudget(income, expenses) {
    const savingCapacity = income - expenses;
    const savingsPercentage = (savingCapacity / income) * 100;

    return {
      monthlyIncome: income,
      monthlyExpenses: expenses,
      monthlySavings: savingCapacity,
      savingsPercentage: savingsPercentage.toFixed(2),
      budgetAllocation: {
        essentials: (income * BUDGET_ALLOCATION.essentials) / 100,
        savings: (income * BUDGET_ALLOCATION.savings) / 100,
        discretionary: (income * BUDGET_ALLOCATION.discretionary) / 100,
      },
      recommendation:
        savingsPercentage < 20
          ? "⚠️ Low savings rate. Try to cut expenses or increase income."
          : savingsPercentage < 50
            ? "✅ Good savings rate. Maintain this and invest wisely."
            : "🚀 Excellent savings rate. You can be aggressive with investments.",
    };
  }

  static calculateEmergencyFund(monthlyExpenses) {
    const requiredMonths = TAX_CONSTANTS.EMERGENCY_FUND_MONTHS;
    const emergencyFundAmount = monthlyExpenses * requiredMonths;

    return {
      recommended: emergencyFundAmount,
      months: requiredMonths,
      recommendation: `Keep ₹${emergencyFundAmount.toLocaleString("en-IN")} liquid assets (${requiredMonths} months of expenses)`,
    };
  }

  static planGoals(goals, monthlySavings) {
    // Simple SIP calculation: FV = P * [((1 + r)^n - 1) / r]
    // Using 12% annual return for equity, 7% for debt

    return goals.map((goal) => {
      const monthlyAmount = monthlySavings * 0.5; // Allocate 50% of savings to goals
      const months = goal.years * 12;
      const monthlyRate = 0.12 / 12; // 12% annual = 1% monthly

      // Future Value calculation for SIP
      const fv =
        monthlyAmount *
        (Math.pow(1 + monthlyRate, months) - 1) /
        monthlyRate;

      return {
        goalName: goal.name,
        targetAmount: goal.amount,
        timeframe: goal.years,
        priority: goal.priority,
        requiredMonthlyInvestment: Math.ceil(
          goal.amount / months / (1.01 ** months)
        ),
        projectedAmount: Math.round(fv),
        achievable: fv >= goal.amount,
      };
    });
  }
}

/**
 * TAX OPTIMIZER AGENT
 * Handles 80C, 80D, NPS, and HRA optimization
 */
class TaxOptimizerAgent {
  static optimizeTaxSavings(income, rent, hasHealth) {
    let tax80C = 0;
    let tax80D = 0;
    let nps = 0;
    let hra = 0;

    // Section 80C Optimization (₹1.5L)
    const savingsCapacity = income * 0.2; // Assume 20% can be saved
    tax80C = Math.min(savingsCapacity, TAX_CONSTANTS.SECTION_80C_LIMIT);

    // Section 80D (Health Insurance)
    if (hasHealth) {
      tax80D = TAX_CONSTANTS.SECTION_80D_LIMIT; // ₹50k individual
    }

    // NPS contribution (80CCD(1B)) - Additional ₹50k
    nps = Math.min(savingsCapacity * 0.3, TAX_CONSTANTS.NPS_LIMIT);

    // HRA Deduction
    const annualRent = rent * 12;
    const tenPercentIncome = income * 12 * 0.1;
    const fiftyPercentIncome = income * 12 * 0.5;
    hra = Math.min(
      annualRent * 0.5,
      Math.min(tenPercentIncome, fiftyPercentIncome)
    );

    const totalTaxBenefit = tax80C + tax80D + nps + hra;

    // Assuming 30% tax bracket
    const taxSavingsAmount = totalTaxBenefit * 0.3;

    return {
      section80C: {
        limit: TAX_CONSTANTS.SECTION_80C_LIMIT,
        suggested: Math.round(tax80C),
        instruments: ["PPF", "ULIP", "Term Insurance", "SIP in ELSS Funds"],
      },
      section80D: {
        limit: TAX_CONSTANTS.SECTION_80D_LIMIT,
        suggested: tax80D,
        instruments: ["Health Insurance Premium"],
      },
      nps: {
        limit: TAX_CONSTANTS.NPS_LIMIT,
        suggested: Math.round(nps),
        instruments: ["NPS Account"],
      },
      hra: {
        limit: Math.round(hra / 12),
        monthlyDeduction: Math.round(hra / 12),
        annualDeduction: Math.round(hra),
        requirement: "Must submit rent receipt",
      },
      totalDeduction: Math.round(totalTaxBenefit),
      estimatedTaxSavings: Math.round(taxSavingsAmount),
      taxBracket: "30%",
    };
  }

  static optimizeHRAForCouple(partner1Income, partner2Income, rent) {
    const calculateHRA = (income, rent) => {
      const annualRent = rent * 12;
      const tenPercentIncome = income * 12 * 0.1;
      const fiftyPercentIncome = income * 12 * 0.5;
      return Math.min(
        annualRent * 0.5,
        Math.min(tenPercentIncome, fiftyPercentIncome)
      );
    };

    const hra1 = calculateHRA(partner1Income, rent);
    const hra2 = calculateHRA(partner2Income, rent);

    // Optimize: higher income earner should claim full HRA
    let bestStrategy;
    if (hra1 > hra2) {
      bestStrategy = {
        recommender: "Partner 1 (Higher income)",
        claimer: "Partner 1",
        monthlyHRA: Math.round(hra1 / 12),
        annualHRA: Math.round(hra1),
        partner2Approach: "No HRA claim",
        totalBenefit: Math.round(hra1),
        rentSplit: {
          partner1: rent, // Partner 1 pays full rent
          partner2: 0,
        },
      };
    } else {
      bestStrategy = {
        recommender: "Partner 2 (Higher income)",
        claimer: "Partner 2",
        monthlyHRA: Math.round(hra2 / 12),
        annualHRA: Math.round(hra2),
        partner1Approach: "No HRA claim",
        totalBenefit: Math.round(hra2),
        rentSplit: {
          partner1: 0,
          partner2: rent, // Partner 2 pays full rent
        },
      };
    }

    return {
      strategy: bestStrategy,
      note: "Only one partner can claim HRA for the same rent",
      taxSavingsOptimization: "Assigned to higher earner for maximum benefit",
    };
  }
}

/**
 * INVESTMENT AGENT
 * Handles SIP planning, risk profiling, and portfolio allocation
 */
class InvestmentAgent {
  static assessRiskProfile(age, timeHorizon, investmentAmount) {
    // Simple risk profiling
    if (age > 50 || timeHorizon < 5) {
      return "conservative";
    } else if (age < 35 && timeHorizon > 10) {
      return "aggressive";
    }
    return "moderate";
  }

  static suggestSIPAllocation(investmentAmount, riskProfile = "moderate") {
    const allocation = RISK_PROFILES[riskProfile];

    return {
      riskProfile: riskProfile,
      monthlyInvestment: investmentAmount,
      allocation: {
        equity: {
          percentage: allocation.equity,
          amount: Math.round((investmentAmount * allocation.equity) / 100),
          funds: ["Nifty 50 Index Fund", "Mid-Cap Fund", "Small-Cap Fund"],
        },
        debt: {
          percentage: allocation.debt,
          amount: Math.round((investmentAmount * allocation.debt) / 100),
          funds: ["Liquid Fund", "Short-term Bond Fund", "FD Ladder"],
        },
        goldFund: {
          percentage: allocation.goldFund,
          amount: Math.round((investmentAmount * allocation.goldFund) / 100),
          funds: ["Sovereign Gold Bond", "Gold ETF"],
        },
      },
      description: allocation.description,
      expectedAnnualReturn: `${riskProfile === "conservative" ? "7-8%" : riskProfile === "moderate" ? "10-12%" : "14-16%"}`,
    };
  }

  static calculateMaturityAmount(monthlyInvestment, years, annualReturn) {
    const months = years * 12;
    const monthlyRate = annualReturn / 12 / 100;
    const maturityAmount =
      monthlyInvestment *
      (Math.pow(1 + monthlyRate, months) - 1) /
      monthlyRate;
    return Math.round(maturityAmount);
  }

  static suggestInsurance(income, dependents) {
    return {
      termInsurance: {
        recommended: Math.min(income * 10, 5000000), // 10x annual income, max 50 lakhs
        coverage: `₹${(Math.min(income * 10, 5000000) / 100000).toFixed(0)} lakh`,
        monthly: Math.round(Math.min(income * 10, 5000000) / 100000 / 60),
        rationale: "10x annual income is standard",
      },
      healthInsurance: {
        recommended: 500000, // ₹5 lakh base
        coverage: "₹5 lakh (family floater)",
        monthly: 2000,
        rationale: "Family health cover",
      },
      recommendations: [
        "Take term insurance early (lower premiums)",
        "Link health insurance to employer benefits",
        "Review annual coverage",
      ],
    };
  }
}

module.exports = {
  FinancePlannerAgent,
  TaxOptimizerAgent,
  InvestmentAgent,
};
