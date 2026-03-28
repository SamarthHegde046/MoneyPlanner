import React, { useState } from "react";

/**
 * Financial Plan Display Component
 * Shows the structured financial plan output
 */
const FinancialPlanDisplay = ({ plan }) => {
  const [expandedSection, setExpandedSection] = useState("summary");

  if (!plan) {
    return (
      <div className="p-8 text-center text-gray-400">
        <p>Generate a financial plan to see results</p>
      </div>
    );
  }

  const Section = ({ title, icon, id, children }) => (
    <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden">
      <button
        onClick={() =>
          setExpandedSection(expandedSection === id ? null : id)
        }
        className="w-full bg-gray-50 hover:bg-gray-100 p-4 flex items-center justify-between font-semibold text-gray-700"
      >
        <span className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          {title}
        </span>
        <span className="text-2xl">
          {expandedSection === id ? "−" : "+"}
        </span>
      </button>
      {expandedSection === id && (
        <div className="p-4 border-t border-gray-200 bg-white">{children}</div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Summary */}
      <Section title="Summary" icon="📋" id="summary">
        <p className="text-gray-700">{plan.summary}</p>
      </Section>

      {/* Budget Allocation */}
      {plan.budgetAllocation && (
        <Section title="Budget Allocation (50-30-20)" icon="📊" id="budget">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-sm text-gray-600">Essentials</p>
              <p className="text-xl font-bold text-blue-600">
                ₹{Math.round(
                  plan.budgetAllocation.budgetAllocation.essentials
                ).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">50%</p>
            </div>
            <div className="bg-green-50 p-3 rounded">
              <p className="text-sm text-gray-600">Savings</p>
              <p className="text-xl font-bold text-green-600">
                ₹{Math.round(
                  plan.budgetAllocation.budgetAllocation.savings
                ).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">20%</p>
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <p className="text-sm text-gray-600">Discretionary</p>
              <p className="text-xl font-bold text-purple-600">
                ₹{Math.round(
                  plan.budgetAllocation.budgetAllocation.discretionary
                ).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">30%</p>
            </div>
          </div>
        </Section>
      )}

      {/* Emergency Fund */}
      {plan.emergencyFund && (
        <Section title="Emergency Fund" icon="🛡️" id="emergency">
          <div className="bg-yellow-50 p-4 rounded">
            <p className="text-gray-700 mb-2">
              Recommended Emergency Fund: <strong>₹{plan.emergencyFund.recommended.toLocaleString("en-IN")}</strong>
            </p>
            <p className="text-sm text-gray-600">
              {plan.emergencyFund.recommendation}
            </p>
          </div>
        </Section>
      )}

      {/* Tax Savings */}
      {plan.taxSavings && (
        <Section title="Tax Optimization" icon="💰" id="tax">
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-green-50 rounded">
              <span className="text-gray-700">Section 80C Limit</span>
              <span className="font-bold text-green-600">
                ₹{plan.taxSavings.section80C.limit.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between p-3 bg-blue-50 rounded">
              <span className="text-gray-700">Suggested 80C</span>
              <span className="font-bold text-blue-600">
                ₹{plan.taxSavings.section80C.suggested.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between p-3 bg-purple-50 rounded">
              <span className="text-gray-700">Total Tax Savings</span>
              <span className="font-bold text-purple-600">
                ₹{plan.taxSavings.estimatedTaxSavings.toLocaleString("en-IN")}/year
              </span>
            </div>
            {plan.taxSavings.section80D && (
              <div className="flex justify-between p-3 bg-orange-50 rounded">
                <span className="text-gray-700">Health Insurance (80D)</span>
                <span className="font-bold text-orange-600">
                  ₹{plan.taxSavings.section80D.suggested.toLocaleString("en-IN")}
                </span>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* SIP Plan */}
      {plan.sipPlan && (
        <Section title="SIP Investment Plan" icon="📈" id="sip">
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-gray-50 rounded font-semibold">
              <span>Monthly SIP</span>
              <span className="text-blue-600">
                ₹{plan.sipPlan.monthlyInvestment.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-blue-50 p-3 rounded text-center">
                <p className="text-xs text-gray-600">Equity</p>
                <p className="text-lg font-bold text-blue-600">
                  {plan.sipPlan.allocation.equity.percentage}%
                </p>
                <p className="text-xs text-gray-600">
                  ₹{plan.sipPlan.allocation.equity.amount.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="bg-green-50 p-3 rounded text-center">
                <p className="text-xs text-gray-600">Debt</p>
                <p className="text-lg font-bold text-green-600">
                  {plan.sipPlan.allocation.debt.percentage}%
                </p>
                <p className="text-xs text-gray-600">
                  ₹{plan.sipPlan.allocation.debt.amount.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="bg-yellow-50 p-3 rounded text-center">
                <p className="text-xs text-gray-600">Gold</p>
                <p className="text-lg font-bold text-yellow-600">
                  {plan.sipPlan.allocation.goldFund.percentage}%
                </p>
                <p className="text-xs text-gray-600">
                  ₹{plan.sipPlan.allocation.goldFund.amount.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Insurance */}
      {plan.insurance && (
        <Section title="Insurance Planning" icon="🏥" id="insurance">
          <div className="space-y-3">
            <div className="bg-red-50 p-3 rounded">
              <p className="text-sm text-gray-600">Term Insurance</p>
              <p className="text-xl font-bold text-red-600">
                ₹{plan.insurance.termInsurance.recommended.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">
                {plan.insurance.termInsurance.rationale}
              </p>
            </div>
            <div className="bg-pink-50 p-3 rounded">
              <p className="text-sm text-gray-600">Health Insurance</p>
              <p className="text-xl font-bold text-pink-600">
                ₹{plan.insurance.healthInsurance.recommended.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">
                {plan.insurance.healthInsurance.rationale}
              </p>
            </div>
          </div>
        </Section>
      )}

      {/* Net Worth */}
      {plan.netWorth && (
        <Section title="Net Worth" icon="💼" id="networth">
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-green-50 rounded">
              <span className="text-gray-700">Total Assets</span>
              <span className="font-bold text-green-600">
                ₹{plan.netWorth.totalAssets.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between p-3 bg-red-50 rounded">
              <span className="text-gray-700">Total Liabilities</span>
              <span className="font-bold text-red-600">
                ₹{plan.netWorth.totalLiabilities.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between p-3 bg-blue-50 rounded font-bold border-2 border-blue-200">
              <span className="text-gray-700">Net Worth</span>
              <span className="text-blue-600">
                ₹{plan.netWorth.netWorth.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </Section>
      )}

      {/* Recommendations */}
      {plan.recommendations && (
        <Section title="Recommendations" icon="💡" id="recommendations">
          <div className="space-y-2">
            {plan.recommendations.map((rec, idx) => (
              <div key={idx} className="flex items-start gap-3 p-2">
                <span className="flex-shrink-0 mt-1">→</span>
                <p className="text-gray-700">{rec}</p>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
};

export default FinancialPlanDisplay;
