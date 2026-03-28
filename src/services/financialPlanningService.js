const {
  FinancePlannerAgent,
  TaxOptimizerAgent,
  InvestmentAgent,
} = require("./aiAgents");

class FinancialPlanningService {
  /**
   * Generate individual financial plan
   */
  static generateIndividualPlan(userData) {
    try {
      // Step 1: Budget Analysis
      const budgetAnalysis = FinancePlannerAgent.analyzeBudget(
        userData.income,
        userData.monthlyExpenses
      );

      // Step 2: Emergency Fund
      const emergencyFund = FinancePlannerAgent.calculateEmergencyFund(
        userData.monthlyExpenses
      );

      // Step 3: Goal Planning
      const goalsPlanning = FinancePlannerAgent.planGoals(
        userData.goals,
        budgetAnalysis.monthlySavings
      );

      // Step 4: Tax Optimization
      const taxOptimization = TaxOptimizerAgent.optimizeTaxSavings(
        userData.income,
        userData.rent,
        true
      );

      // Step 5: Investment Planning
      const riskProfile = InvestmentAgent.assessRiskProfile(
        userData.age || 35,
        10
      );
      const sipAllocation = InvestmentAgent.suggestSIPAllocation(
        budgetAnalysis.monthlySavings * 0.3, // 30% of savings for SIP
        riskProfile
      );

      // Step 6: Insurance Planning
      const insurancePlan = InvestmentAgent.suggestInsurance(userData.income, 2);

      // Step 7: Net Worth
      const netWorth = {
        totalAssets: userData.assets + emergencyFund.recommended,
        totalLiabilities: userData.liabilities,
        netWorth:
          userData.assets +
          emergencyFund.recommended -
          userData.liabilities,
      };

      // Combine into final plan
      const plan = {
        summary: `Financial plan for ${userData.name}. Monthly savings capacity: ₹${budgetAnalysis.monthlySavings.toLocaleString("en-IN")}. Tax savings potential: ₹${taxOptimization.estimatedTaxSavings.toLocaleString("en-IN")} annually.`,
        budgetAllocation: budgetAnalysis,
        emergencyFund: emergencyFund,
        goals: goalsPlanning,
        taxSavings: taxOptimization,
        sipPlan: sipAllocation,
        insurance: insurancePlan,
        netWorth: netWorth,
        riskProfile: riskProfile,
        recommendations: this.generateRecommendations(
          userData,
          budgetAnalysis,
          taxOptimization
        ),
      };

      return plan;
    } catch (error) {
      console.error("Error generating individual plan:", error);
      throw error;
    }
  }

  /**
   * Generate couple's joint financial plan
   */
  static generateCouplePlan(partner1, partner2) {
    try {
      // Get individual plans
      const plan1 = this.generateIndividualPlan(partner1);
      const plan2 = this.generateIndividualPlan(partner2);

      // Combined metrics
      const combinedIncome = partner1.income + partner2.income;
      const combinedExpenses =
        partner1.monthlyExpenses + partner2.monthlyExpenses;
      const combinedSavings = combinedIncome - combinedExpenses;

      // Optimize HRA for couple
      const hraOptimization = TaxOptimizerAgent.optimizeHRAForCouple(
        partner1.income,
        partner2.income,
        partner1.rent || partner2.rent || 0
      );

      // Combined tax optimization
      const combinedTaxOptimization = TaxOptimizerAgent.optimizeTaxSavings(
        combinedIncome,
        partner1.rent || partner2.rent || 0,
        true
      );

      // Suggest combined SIP strategy
      const combinedSIP = InvestmentAgent.suggestSIPAllocation(
        combinedSavings * 0.3,
        "moderate"
      );

      // Allocate between partners for tax efficiency
      const sipAllocation = {
        combined: combinedSIP,
        allocation: {
          partner1Equity: Math.round(
            (combinedSIP.allocation.equity.amount * partner1.income) /
            combinedIncome
          ),
          partner1Debt: Math.round(
            (combinedSIP.allocation.debt.amount * partner1.income) /
            combinedIncome
          ),
          partner2Equity: Math.round(
            (combinedSIP.allocation.equity.amount * partner2.income) /
            combinedIncome
          ),
          partner2Debt: Math.round(
            (combinedSIP.allocation.debt.amount * partner2.income) /
            combinedIncome
          ),
        },
      };

      // Combined net worth
      const combinedNetWorth = {
        totalAssets: plan1.netWorth.totalAssets + plan2.netWorth.totalAssets,
        totalLiabilities:
          plan1.netWorth.totalLiabilities + plan2.netWorth.totalLiabilities,
        netWorth:
          plan1.netWorth.netWorth + plan2.netWorth.netWorth,
      };

      // Combined insurance planning
      const combinedInsurance = {
        partner1: InvestmentAgent.suggestInsurance(partner1.income, 2),
        partner2: InvestmentAgent.suggestInsurance(partner2.income, 2),
        jointRecommendation: {
          familyHealthInsurance:
            "₹10 lakh family floater (covers both + dependents)",
          costPerMonth: 4000,
        },
      };

      // Shared goals
      const sharedGoals = this.mergeSharedGoals(partner1.goals, partner2.goals);

      const couplePlan = {
        summary: `Joint financial plan for ${partner1.name} & ${partner2.name}. Combined monthly income: ₹${combinedIncome.toLocaleString("en-IN")}. Combined savings: ₹${combinedSavings.toLocaleString("en-IN")}. Optimized for couple's tax benefits.`,
        partners: {
          partner1: {
            name: partner1.name,
            income: partner1.income,
            expenses: partner1.monthlyExpenses,
          },
          partner2: {
            name: partner2.name,
            income: partner2.income,
            expenses: partner2.monthlyExpenses,
          },
        },
        combined: {
          totalIncome: combinedIncome,
          totalExpenses: combinedExpenses,
          totalSavings: combinedSavings,
        },
        hraStrategy: hraOptimization,
        taxSavings: combinedTaxOptimization,
        sipPlan: sipAllocation,
        insurance: combinedInsurance,
        netWorth: combinedNetWorth,
        sharedGoals: sharedGoals,
        recommendations: this.generateCoupleRecommendations(
          partner1,
          partner2,
          hraOptimization,
          combinedTaxOptimization
        ),
      };

      return couplePlan;
    } catch (error) {
      console.error("Error generating couple plan:", error);
      throw error;
    }
  }

  static generateRecommendations(userData, budgetAnalysis, taxOptimization) {
    const recommendations = [];

    // Savings rate check
    if (parseFloat(budgetAnalysis.savingsPercentage) < 20) {
      recommendations.push(
        "⚠️ Increase savings rate to at least 20% of income"
      );
    }

    // Tax optimization
    if (taxOptimization.estimatedTaxSavings > 100000) {
      recommendations.push(
        `💰 Tax savings potential: ₹${taxOptimization.estimatedTaxSavings.toLocaleString("en-IN")}/year`
      );
    }

    // Emergency fund
    recommendations.push("🛡️ Maintain 6 months emergency fund in liquid assets");

    // Investment
    recommendations.push("📈 Start SIP in low-cost index funds");

    // Insurance
    recommendations.push("🏥 Take term insurance - essential for income protection");

    return recommendations;
  }

  static generateCoupleRecommendations(
    partner1,
    partner2,
    hraOptimization,
    taxOptimization
  ) {
    const recommendations = [];

    recommendations.push(
      `💡 HRA Strategy: ${hraOptimization.strategy.recommender} should claim HRA for maximum benefit`
    );

    recommendations.push(
      "💑 File jointly to utilize both incomes for deductions"
    );

    recommendations.push(
      `📊 Combined tax savings potential: ₹${taxOptimization.estimatedTaxSavings.toLocaleString("en-IN")}/year`
    );

    recommendations.push("👫 Allocate investments across both partners for tax efficiency");

    recommendations.push(
      "🏡 Plan major goals together: Home, Car, Children, Retirement"
    );

    recommendations.push("💑 Link health insurance: Family floater is most cost-effective");

    return recommendations;
  }

  static mergeSharedGoals(goals1, goals2) {
    // Simple merge - in real app, would deduplicate
    const allGoals = [...goals1, ...goals2];
    return allGoals.sort((a, b) => {
      const priorityOrder = { high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }
}

module.exports = FinancialPlanningService;
