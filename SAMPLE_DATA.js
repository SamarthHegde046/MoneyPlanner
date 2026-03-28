/**
 * Sample Data for Quick Testing
 * Run this after starting the app to populate demo data
 */

const sampleUsers = [
  {
    name: "Rajesh Kumar",
    email: "rajesh@example.com",
    password: "demo123",
    role: "individual",
    income: 600000,
    monthlyExpenses: 50000,
    rent: 20000,
    assets: 500000,
    liabilities: 0,
    riskProfile: "moderate",
    goals: [
      {
        name: "House Purchase",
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
  },
  {
    name: "Priya Sharma",
    email: "priya@example.com",
    password: "demo123",
    role: "individual",
    income: 700000,
    monthlyExpenses: 45000,
    rent: 20000,
    assets: 300000,
    liabilities: 0,
    riskProfile: "aggressive",
    goals: [
      {
        name: "Children Education",
        amount: 2000000,
        years: 15,
        priority: "high",
      },
      {
        name: "Family Trip",
        amount: 500000,
        years: 2,
        priority: "low",
      },
    ],
  },
  {
    name: "Arjun Verma",
    email: "arjun@example.com",
    password: "demo123",
    role: "couple",
    income: 800000,
    monthlyExpenses: 60000,
    rent: 25000,
    assets: 700000,
    liabilities: 200000,
    riskProfile: "moderate",
    goals: [
      {
        name: "Dream Home",
        amount: 8000000,
        years: 12,
        priority: "high",
      },
    ],
  },
  {
    name: "Neha Singh",
    email: "neha@example.com",
    password: "demo123",
    role: "couple",
    income: 900000,
    monthlyExpenses: 60000,
    rent: 25000,
    assets: 600000,
    liabilities: 150000,
    riskProfile: "conservative",
  },
];

// Link couple data
// To be set after creating users:
// arjun.partnerId = neha._id
// neha.partnerId = arjun._id

module.exports = { sampleUsers };
