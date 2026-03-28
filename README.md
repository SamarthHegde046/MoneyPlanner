# Backend README

## 🚀 Backend Setup

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Setup MongoDB Atlas
#    a. Go to https://www.mongodb.com/cloud/atlas
#    b. Create free cluster (M0 tier)
#    c. Add database user
#    d. Copy connection string

# 4. Update .env file with:
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/finplanner?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

### Running the Server

**Development** (with auto-restart):
```bash
npm run dev
```

**Production**:
```bash
npm start
```

Server will start on `http://localhost:5000`

### API Health Check

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "🚀 AI Money Mentor Backend is running",
  "timestamp": "2024-03-28T10:30:00.000Z"
}
```

## 📝 Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "individual" | "couple",
  income: Number,
  monthlyExpenses: Number,
  rent: Number,
  assets: Number,
  liabilities: Number,
  riskProfile: "conservative" | "moderate" | "aggressive",
  goals: [{
    name: String,
    amount: Number,
    years: Number,
    priority: "high" | "medium" | "low"
  }],
  partnerId: ObjectId (ref to User),
  partnerName: String,
  investmentHistory: [{
    date: Date,
    type: String,
    amount: Number,
    description: String
  }],
  financialPlans: [{
    date: Date,
    planType: String,
    result: Object
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Financial Plan Model
```javascript
{
  userId: ObjectId,
  partnerId: ObjectId,
  planType: "individual" | "couple",
  summary: String,
  taxSavings: { ... },
  hraStrategy: { ... },
  sipPlan: { ... },
  insurance: { ... },
  goals: [ ... ],
  emergencyFund: { ... },
  budgetAllocation: { ... },
  netWorth: { ... },
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints Quick Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | /api/auth/register | ❌ | Register new user |
| POST | /api/auth/login | ❌ | Login user |
| GET | /api/users/profile | ✅ | Get user profile |
| PUT | /api/users/profile | ✅ | Update user profile |
| POST | /api/users/link-partner | ✅ | Link couple partners |
| POST | /api/finance/plan/individual | ✅ | Generate individual plan |
| POST | /api/finance/plan/couple | ✅ | Generate couple plan |
| GET | /api/finance/plans/history | ✅ | Get plan history |
| GET | /api/finance/plan/:planId | ✅ | Get specific plan |

## 🧠 Core Services

### AI Agents (aiAgents.js)

Three specialized agents run in sequence:

1. **FinancePlannerAgent**
   - Budget analysis using 50-30-20 rule
   - Emergency fund calculation
   - Goal-based SIP planning

2. **TaxOptimizerAgent**
   - Section 80C optimization (₹1.5L)
   - Section 80D health insurance (₹50K)
   - NPS planning (₹50K additional)
   - HRA deduction computation
   - Couple's HRA optimization

3. **InvestmentAgent**
   - Risk profiling
   - SIP allocation (Equity/Debt/Gold)
   - Insurance recommendations
   - Expected return calculations

### Financial Planning Service (financialPlanningService.js)

Orchestrates the agents and combines outputs:
- `generateIndividualPlan()` → Combines all agents for single user
- `generateCouplePlan()` → Optimizes for couples, handles HRA strategy

## 🔒 Security

- Passwords hashed with bcryptjs (10 salt rounds)
- JWT tokens with 7-day expiration
- Protected routes via auth middleware
- Environment variables for sensitive data

## 🐛 Troubleshooting

**MongoDB Atlas Connection Error**
```
1. Check connection string format:
   mongodb+srv://username:password@cluster.mongodb.net/dbname

2. Verify username and password (not default 'admin')

3. Check IP whitelist in MongoDB Atlas:
   Network Access → IP Whitelist
   Add your IP or use 0.0.0.0/0 (dev only)

4. Verify cluster is running (not paused)
   Atlas → Clusters → Check status
```

**Port Already in Use**
```
Change PORT in .env or kill existing process:
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -ti:5000 | xargs kill -9
```

**JWT Token Error**
```
Clear localStorage in browser and re-login
```

## 🚀 Deployment Checklist

- [ ] Update JWT_SECRET to strong random string
- [ ] Set MONGODB_URI to production database
- [ ] Set NODE_ENV=production
- [ ] Enable CORS with specific origin
- [ ] Set up error logging (Sentry, etc.)
- [ ] Configure rate limiting
- [ ] Enable HTTPS
- [ ] Set up CI/CD pipeline

---

**Happy Coding! 🚀**
