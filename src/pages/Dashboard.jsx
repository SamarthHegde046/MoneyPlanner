import React, { useState } from "react";
import Chat from "../components/Chat";
import IndividualPlannerForm from "../components/IndividualPlannerForm";
import CouplePlannerForm from "../components/CouplePlannerForm";

/**
 * Dashboard - Main app page after login
 */
const Dashboard = ({ user, token, onLogout }) => {
  const [activeTab, setActiveTab] = useState("individual");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">💰 FinPlanner</h1>
            <p className="text-gray-600 text-sm">AI Money Mentor - Couple's Financial Planner</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-gray-800">{user?.name}</p>
              <p className="text-sm text-gray-600">{user?.email}</p>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-0">
            <button
              onClick={() => setActiveTab("individual")}
              className={`px-6 py-4 font-semibold border-b-2 transition ${
                activeTab === "individual"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              📊 Individual Planning
            </button>
            <button
              onClick={() => setActiveTab("couple")}
              className={`px-6 py-4 font-semibold border-b-2 transition ${
                activeTab === "couple"
                  ? "border-pink-600 text-pink-600"
                  : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              👫 Couple Planning
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={`px-6 py-4 font-semibold border-b-2 transition ${
                activeTab === "chat"
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              💬 Chat with AI
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "individual" && (
          <div>
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-900">📝 Individual Financial Plan</h3>
              <p className="text-sm text-blue-700 mt-1">
                Plan your personal finances: budgeting, investments, goals, and tax optimization.
              </p>
            </div>
            <IndividualPlannerForm token={token} />
          </div>
        )}

        {activeTab === "couple" && (
          <div>
            <div className="mb-6 p-4 bg-pink-50 border border-pink-200 rounded-lg">
              <h3 className="font-semibold text-pink-900">💑 Couple Financial Plan</h3>
              <p className="text-sm text-pink-700 mt-1">
                Optimize finances as a couple: HRA strategy, joint taxes, combined investments, and shared goals.
              </p>
            </div>
            <CouplePlannerForm token={token} />
          </div>
        )}

        {activeTab === "chat" && (
          <div className="bg-white rounded-lg shadow overflow-hidden" style={{ height: "600px" }}>
            <Chat token={token} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
