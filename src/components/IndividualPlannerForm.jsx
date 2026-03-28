import React, { useState } from "react";
import axios from "axios";
import FinancialPlanDisplay from "./FinancialPlanDisplay";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

/**
 * Individual Financial Planning Form
 */
const IndividualPlannerForm = ({ token }) => {
  const [formData, setFormData] = useState({
    income: 500000,
    monthlyExpenses: 50000,
    rent: 20000,
    assets: 500000,
    liabilities: 0,
    goals: [
      {
        name: "House",
        amount: 5000000,
        years: 10,
        priority: "high",
      },
      {
        name: "Car",
        amount: 1000000,
        years: 5,
        priority: "medium",
      },
      {
        name: "Retirement",
        amount: 2000000,
        years: 25,
        priority: "high",
      },
    ],
  });

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: parseFloat(value),
    });
  };

  const handleGoalChange = (index, field, value) => {
    const updatedGoals = [...formData.goals];
    updatedGoals[index][field] = isNaN(value) ? value : parseFloat(value);
    setFormData({ ...formData, goals: updatedGoals });
  };

  const addGoal = () => {
    setFormData({
      ...formData,
      goals: [
        ...formData.goals,
        {
          name: "",
          amount: 0,
          years: 0,
          priority: "medium",
        },
      ],
    });
  };

  const removeGoal = (index) => {
    const updatedGoals = formData.goals.filter((_, i) => i !== index);
    setFormData({ ...formData, goals: updatedGoals });
  };

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // First, update user profile
      await axios.put(
        `${API_BASE_URL}/users/profile`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Then generate financial plan
      const response = await axios.post(
        `${API_BASE_URL}/finance/plan/individual`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setPlan(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error generating plan");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Form */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          📊 Individual Financial Planning
        </h2>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleGeneratePlan} className="space-y-6">
          {/* Income & Expenses */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Income & Expenses
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Annual Income (₹)
                </label>
                <input
                  type="number"
                  name="income"
                  value={formData.income}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Monthly Expenses (₹)
                </label>
                <input
                  type="number"
                  name="monthlyExpenses"
                  value={formData.monthlyExpenses}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Monthly Rent (₹)
                </label>
                <input
                  type="number"
                  name="rent"
                  value={formData.rent}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Assets & Liabilities */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Current Assets & Liabilities
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Total Assets (₹)
                </label>
                <input
                  type="number"
                  name="assets"
                  value={formData.assets}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Total Liabilities (₹)
                </label>
                <input
                  type="number"
                  name="liabilities"
                  value={formData.liabilities}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Goals */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">
                Financial Goals
              </h3>
              <button
                type="button"
                onClick={addGoal}
                className="text-blue-500 text-sm font-semibold hover:underline"
              >
                + Add Goal
              </button>
            </div>
            <div className="space-y-3">
              {formData.goals.map((goal, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-700">
                      Goal {index + 1}
                    </span>
                    {formData.goals.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeGoal(index)}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Goal name"
                      value={goal.name}
                      onChange={(e) =>
                        handleGoalChange(index, "name", e.target.value)
                      }
                      className="col-span-2 px-3 py-2 border border-gray-300 rounded text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Target amount (₹)"
                      value={goal.amount}
                      onChange={(e) =>
                        handleGoalChange(index, "amount", e.target.value)
                      }
                      className="px-3 py-2 border border-gray-300 rounded text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Years"
                      value={goal.years}
                      onChange={(e) =>
                        handleGoalChange(index, "years", e.target.value)
                      }
                      className="px-3 py-2 border border-gray-300 rounded text-sm"
                    />
                    <select
                      value={goal.priority}
                      onChange={(e) =>
                        handleGoalChange(index, "priority", e.target.value)
                      }
                      className="col-span-2 px-3 py-2 border border-gray-300 rounded text-sm"
                    >
                      <option value="high">🔴 High Priority</option>
                      <option value="medium">🟡 Medium Priority</option>
                      <option value="low">🟢 Low Priority</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating Plan..." : "Generate Financial Plan"}
          </button>
        </form>
      </div>

      {/* Plan Display */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          📈 Your Financial Plan
        </h2>
        <FinancialPlanDisplay plan={plan} />
      </div>
    </div>
  );
};

export default IndividualPlannerForm;
