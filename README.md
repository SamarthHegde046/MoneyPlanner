# Frontend README

## 🎨 Frontend Setup

### Prerequisites
- Node.js v16+
- npm or yarn
- Backend running on http://localhost:5000

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Update .env with backend URL
REACT_APP_API_URL=http://localhost:5000/api

# 4. Start development server
npm start
```

App will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
# Creates optimized build in build/ folder
```

## 📁 Component Structure

### Pages
- **LoginPage** - User login form
- **RegisterPage** - User registration form
- **Dashboard** - Main app after login (tabbed interface)

### Components
- **Chat** - WhatsApp-style chat UI for AI assistant
- **IndividualPlannerForm** - Single user financial planning
- **CouplePlannerForm** - Joint couple planning (MAIN USP)
- **FinancialPlanDisplay** - Structured plan visualization

## 🎨 UI Features

### Design System
- **Color Scheme**: Blue (primary), Pink (couple), Green/Red (actions)
- **Styling**: TailwindCSS + custom CSS
- **Responsive**: Mobile-first, works on all devices
- **Dark Mode**: Ready (can be extended)

### Key UI Elements

#### Individual Planner Form
- Income/Expense inputs with auto-calculation
- Goal management (add/remove)
- Real-time savings capacity display
- Visual plan output with expandable sections

#### Couple Planner Form
- Dual forms for partner A & B
- Combined metrics display
- HRA optimization strategy section
- Tax savings calculation

#### Financial Plan Display
- Expandable sections for each category
- Visual cards for key metrics
- Color-coded sections (Green=Good, Red=Warning)
- Responsive grid layout

#### Chat Interface
- Message bubbles (user vs AI)
- Real-time message display
- Typing indicators
- Timestamps on messages

## 🔄 State Management

Currently using React's built-in `useState` for simplicity.

For larger projects, consider adding:
- Redux for global state
- Context API for auth state
- React Query for API calls

## 🔌 API Integration

Axios is used for API calls with JWT auth:

```javascript
// Example: Make authenticated API call
const response = await axios.post(
  `${API_BASE_URL}/finance/plan/individual`,
  {},
  {
    headers: { Authorization: `Bearer ${token}` }
  }
);
```

## 🎨 Customization

### Change Primary Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'primary': '#your-color',
      'secondary': '#your-color'
    }
  }
}
```

### Update Branding
- Logo: Replace in `public/` folder
- App Name: Update in `App.jsx` and `index.html`
- UI Text: Update in component files

## 📱 Mobile Optimization

The app is fully responsive:
- Mobile: Single column layout
- Tablet: Adjusted spacing
- Desktop: Full 2-column layout (form + output)

Test responsive design:
```bash
# Press F12 in browser → Click mobile icon
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
npm run build
netlify deploy --prod --dir=build
```

### GitHub Pages

```bash
npm install --save-dev gh-pages

# Update package.json:
# "homepage": "https://username.github.io/finplanner"

npm run build
npm run deploy
```

## 🔐 Environment Variables

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

Never commit `.env` file. Use `.env.example` for reference.

## 🐛 Troubleshooting

**"Cannot find module" Error**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API calls failing**
```
Check if backend is running on http://localhost:5000
Check REACT_APP_API_URL in .env file
```

**Port 3000 in use**
```bash
# Use different port
PORT=3001 npm start
```

## 📊 Performance Optimization

Already implemented:
- Code splitting with React.lazy/Suspense
- CSS optimization with TailwindCSS
- Image optimization ready
- Production build

Further optimizations:
- Add service worker for offline support
- Implement lazy loading for images
- Add caching strategies
- Minimize bundle size

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Axios](https://axios-http.com)
- [JWT Authentication](https://jwt.io)

---

**Happy Building! 🎨**
