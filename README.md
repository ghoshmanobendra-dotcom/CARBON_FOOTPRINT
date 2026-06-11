# EcoTrace - Carbon Footprint Awareness Platform

## 1. Project Overview
EcoTrace helps individuals understand, track, and reduce their carbon footprint through an AI-powered smart assistant, personalized insights, and simple daily action tracking.

## 2. Chosen Vertical
**Individual Carbon Awareness (Challenge 3)** - Designing a solution that helps individuals understand, track, and reduce their carbon footprint through simple actions and personalized insights.

## 3. Approach & Logic
- **Emissions Calculation:** EcoTrace uses standardized emission factors (stored in `backend/src/utils/carbonFactors.js`) to convert user activities (e.g., kilometers driven, kWh consumed) into kg of CO2.
- **AI Assistant:** Anthropic's Claude 3.5 Sonnet is integrated into the backend. It receives the user's past 30-day carbon summary in its system prompt to provide highly personalized, data-driven advice and contextualized tips.

## 4. Tech Stack
**Frontend:**
- React 19, Vite, React Router v6
- Tailwind CSS (Dark Biophilic design system)
- Recharts for data visualization
- Framer Motion for animations
- Axios, react-hot-toast, lucide-react

**Backend:**
- Node.js, Express.js
- MongoDB, Mongoose
- JWT Authentication
- Anthropic Claude API SDK
- express-rate-limit, helmet, cors

## 5. Features
- **Authentication:** Secure JWT-based auth with HTTP-only cookies.
- **Dashboard:** Animated footprint, carbon score, emissions line chart, and breakdown by category.
- **Activity Tracker:** Log daily activities (Transport, Energy, Food, Goods) with auto-calculated CO2.
- **AI Assistant:** Context-aware chat powered by Claude that acts as an empathetic carbon footprint advisor.
- **Insights:** AI-generated personalized tips and comparison widgets vs. Indian/Global averages.
- **Profile:** Manage user preferences, diet type, and vehicle type.

## 6. How It Works
1. **Onboarding:** User registers and sets their default vehicle and diet types.
2. **Tracking:** User logs their daily commute, meals, and energy usage on the Tracker page.
3. **Visualization:** The Dashboard visualizes their carbon score and recent trends.
4. **Actionable Advice:** The user chats with the AI Assistant to get tailored advice on reducing their highest emission categories.

## 7. AI Integration
The backend securely communicates with the Anthropic API. Before responding to the user, the backend aggregates the user's recent carbon data from MongoDB and injects it into the system prompt. This ensures Claude provides mathematically accurate and personally relevant advice rather than generic tips.

## 8. Assumptions Made
- India grid emission factor: ~0.82 kg CO2 / kWh.
- Indian average carbon footprint: ~1.9 tonnes/year.
- The AI uses `claude-3-5-sonnet-20240620`.

## 9. Setup Instructions

```bash
# Clone the repository
git clone <repo-url>
cd "CARBON FOOTPRINT"

# 1. Setup Backend
cd backend
npm install
cp .env.example .env
# Open backend/.env and add your MONGODB_URI, JWT_SECRET, and ANTHROPIC_API_KEY
npm run dev

# 2. Setup Frontend (In a new terminal)
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 10. API Documentation
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/activities` - Get user activities (paginated)
- `POST /api/activities` - Log a new activity
- `GET /api/activities/summary` - Get 30-day summary
- `POST /api/ai/chat` - Chat with Claude (Streams response via SSE)
- `GET /api/ai/insights` - Generate 3 personalized tips

## 11. Screenshots
*(Placeholder for UI screenshots)*

## 12. Future Improvements
- Gamification with leaderboards and badges.
- Integration with smart home devices for automatic energy tracking.
- More granular sub-categories for food and goods.
