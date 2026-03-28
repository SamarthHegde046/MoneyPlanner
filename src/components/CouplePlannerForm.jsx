import React, { useState } from "react";
import axios from "axios";
import FinancialPlanDisplay from "./FinancialPlanDisplay";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

/**
 * Couple Financial Planning Form
 * MAIN USP: Joint couple optimization
 */
const CouplePlannerForm = ({ token }) => {
  const [formData, setFormData] = useState({
    partner1: {
      name: "Partner A",
      income: 600000,
      monthlyExpenses: 30000,
      rent: 20000,
      assets: 500000,
      liabilities: 0,
      goals: [
        { name: "House", amount: 5000000, years: 10, priority: "high" },
      ],
    },
    partner2: {
      name: "Partner B",
      income: 700000,
      monthlyExpenses: 30000,
      rent: 20000,
      assets: 300000,
      liabilities: 0,
      goals: [
        { name: "Children Education", amount: 2000000, years: 15, priority: "high" },
      ],
    },
  });

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePartnerChange = (partner, field, value) => {
    setFormData({
      ...formData,
      [partner]: {
        ...formData[partner],
        [field]: isNaN(value) ? value : parseFloat(value),
      },
    });
  };

  const handlePartnerGoalChange = (partner, goalIndex, field, value) => {
    const updatedGoals = [...formData[partner].goals];
    updatedGoals[goalIndex][field] = isNaN(value) ? value : parseFloat(value);
    setFormData({
      ...formData,
      [partner]: {
        ...formData[partner],
        goals: updatedGoals,
      },
    });
  };

  const handleGenerateCouplePlan = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Generate couple plan
      const response = await axios.post(
        `${API_BASE_URL}/finance/plan/couple`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setPlan(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error generating couple plan");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const PartnerForm = ({ partnerKey, partner }) => (
    <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
      <h3 className="text-lg font-bold mb-4 text-gray-800">
        👤 {partner.name}
      </h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Name
          </label>
          <input
            type="text"
            value={partner.name}
            onChange={(e) =>
              handlePartnerChange(partnerKey, "name", e.target.value)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Annual Income (₹)
          </label>
          <input
            type="number"
            value={partner.income}
            onChange={(e) =>
              handlePartnerChange(partnerKey, "income", e.target.value)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Monthly Expenses (₹)
          </label>
          <input
            type="number"
            value={partner.monthlyExpenses}
            onChange={(e) =>
              handlePartnerChange(partnerKey, "monthlyExpenses", e.target.value)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Monthly Rent (₹)
          </label>
          <input
            type="number"
            value={partner.rent}
            onChange={(e) =>
              handlePartnerChange(partnerKey, "rent", e.target.value)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Total Assets (₹)
          </label>
          <input
            type="number"
            value={partner.assets}
            onChange={(e) =>
              handlePartnerChange(partnerKey, "assets", e.target.value)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Form */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          👫 Couple Financial Planning
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          💡 Optimize HRA, taxes, and investments for both partners!
        </p>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleGenerateCouplePlan} className="space-y-6">
          {/* Partner A */}
          <PartnerForm partnerKey="partner1" partner={formData.partner1} />

          {/* Partner B */}
          <PartnerForm partnerKey="partner2" partner={formData.partner2} />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating Couple Plan..." : "Generate Optimized Couple Plan"}
          </button>
        </form>
      </div>

      {/* Plan Display */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          💑 Joint Financial Plan
        </h2>
        <FinancialPlanDisplay plan={plan} />
      </div>
    </div>
  );
};

export default CouplePlannerForm;
