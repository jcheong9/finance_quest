# 💰 FinanceQuest

A full-stack gamified personal finance application that makes managing your money fun and engaging! Track your income and expenses, set financial goals, earn XP, level up, unlock achievements, and compete with friends on the leaderboard.

![FinanceQuest Dashboard](https://via.placeholder.com/800x400?text=FinanceQuest+Dashboard)

## ✨ Features

### 🎮 Gamification
- **XP System**: Earn experience points for financial actions
- **Leveling**: Progress through levels (100 XP per level)
- **Achievements & Badges**: Unlock rewards for milestones
- **Leaderboard**: Compete with other users
- **Visual Progress**: Track your journey with charts and stats

### 💸 Finance Management
- **Transaction Tracking**: Record income and expenses with categories
- **Financial Goals**: Set and track savings targets
- **Dashboard Analytics**: Visualize spending patterns
- **Category Breakdown**: See where your money goes
- **Monthly Trends**: Track your financial progress over time

### 🛠️ Technical Features
- **JWT Authentication**: Secure login and registration
- **RESTful API**: Clean and documented endpoints
- **Real-time Updates**: Instant XP and achievement notifications
- **Responsive Design**: Works on desktop and mobile
- **Modern UI**: Built with Tailwind CSS and ShadCN UI

## 🏗️ Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **PostgreSQL**: Robust relational database
- **SQLAlchemy**: Python ORM for database operations
- **Alembic**: Database migrations
- **JWT**: Secure authentication
- **Pytest**: Unit testing
- **Docker**: Containerization

### Frontend
- **React**: Modern UI library with hooks
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **ShadCN UI**: Beautiful component library
- **Recharts**: Data visualization
- **Zustand**: Lightweight state management
- **Axios**: HTTP client
- **React Router**: Client-side routing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.9 or higher) - [Download](https://www.python.org/)
- **PostgreSQL** (v13 or higher) - [Download](https://www.postgresql.org/)
- **Docker** (optional, for containerized setup) - [Download](https://www.docker.com/)

## 🚀 Quick Start

### Option 1: Docker Setup (Recommended)

The easiest way to get started is with Docker:

```bash
# Navigate to backend directory
cd backend

# Start PostgreSQL and API with docker-compose
docker-compose up -d

# The API will be available at http://localhost:8000
```

Then, in a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

### Option 2: Manual Setup

#### Backend Setup

1. **Create and activate a virtual environment**:
   ```bash
   cd backend
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On macOS/Linux:
   source venv/bin/activate
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up PostgreSQL database**:
   ```bash
   # Create database
   createdb financequest
   
   # Or using psql:
   psql -U postgres
   CREATE DATABASE financequest;
   CREATE USER financequest WITH PASSWORD 'financequest123';
   GRANT ALL PRIVILEGES ON DATABASE financequest TO financequest;
   ```

4. **Configure environment variables**:
   ```bash
   # Copy example env file
   cp .env.example .env
   
   # Edit .env with your settings
   # Make sure to set a strong SECRET_KEY in production!
   ```

5. **Run database migrations**:
   ```bash
   alembic upgrade head
   ```

6. **Start the development server**:
   ```bash
   uvicorn app.main:app --reload
   ```

The API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

#### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`

## 🧪 Running Tests

### Backend Tests

```bash
cd backend
pytest
```

Run tests with coverage:
```bash
pytest --cov=app tests/
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

#### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile
- `GET /api/users/me/achievements` - Get user achievements
- `GET /api/users/leaderboard` - Get top users

#### Transactions
- `POST /api/transactions` - Create a transaction
- `GET /api/transactions` - List all transactions
- `GET /api/transactions/{id}` - Get transaction by ID
- `PUT /api/transactions/{id}` - Update transaction
- `DELETE /api/transactions/{id}` - Delete transaction

#### Goals
- `POST /api/goals` - Create a financial goal
- `GET /api/goals` - List all goals
- `GET /api/goals/{id}` - Get goal by ID
- `PUT /api/goals/{id}` - Update goal
- `DELETE /api/goals/{id}` - Delete goal

#### Dashboard
- `GET /api/dashboard` - Get comprehensive dashboard data

## 🎮 How to Use

### Getting Started

1. **Register an Account**
   - Visit the registration page
   - Enter your email, username, and password
   - Click "Create Account"

2. **Add Your First Transaction**
   - Go to the Dashboard
   - Click "Add Transaction"
   - Enter amount, type (income/expense), category, and description
   - Earn your first 20 XP! 🎉

3. **Create a Financial Goal**
   - Navigate to the Goals page
   - Click "New Goal"
   - Set your target amount and optional deadline
   - Update progress as you save

4. **Level Up and Compete**
   - Earn XP by adding transactions and completing goals
   - Unlock achievements at milestones
   - Check the Leaderboard to see your ranking

### XP Rewards

- **Add Transaction**: +10 XP
- **First Transaction**: +20 XP
- **Complete Goal**: +50 XP
- **Unlock Achievement**: +20-200 XP (varies)
- **Weekly Savings**: +30 XP
- **Budget Adherence**: +25 XP

### Achievements

- 🎯 **First Steps**: Add your first transaction (20 XP)
- 📊 **Getting Started**: Add 10 transactions (50 XP)
- 💎 **Tracker Pro**: Add 50 transactions (100 XP)
- ⭐ **Level 5 Hero**: Reach level 5 (100 XP)
- 🏆 **Level 10 Master**: Reach level 10 (200 XP)
- 💫 **XP Collector**: Earn 500 total XP (50 XP)

## 📁 Project Structure

```
FinanceQuest/
├── backend/
│   ├── app/
│   │   ├── api/              # API endpoints
│   │   │   ├── auth.py
│   │   │   ├── users.py
│   │   │   ├── transactions.py
│   │   │   ├── goals.py
│   │   │   └── dashboard.py
│   │   ├── core/             # Core configurations
│   │   │   ├── config.py
│   │   │   ├── database.py
│   │   │   └── security.py
│   │   ├── models/           # SQLAlchemy models
│   │   │   ├── user.py
│   │   │   ├── transaction.py
│   │   │   ├── goal.py
│   │   │   └── achievement.py
│   │   ├── schemas/          # Pydantic schemas
│   │   │   ├── user.py
│   │   │   ├── transaction.py
│   │   │   ├── goal.py
│   │   │   └── dashboard.py
│   │   ├── services/         # Business logic
│   │   │   └── gamification.py
│   │   └── main.py           # FastAPI application
│   ├── tests/                # Unit tests
│   ├── alembic/              # Database migrations
│   ├── requirements.txt
│   ├── Dockerfile
│   └── docker-compose.yml
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── ui/          # ShadCN UI components
│   │   │   ├── Layout.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Goals.jsx
│   │   │   └── Leaderboard.jsx
│   │   ├── store/           # State management
│   │   │   └── useAuthStore.js
│   │   ├── lib/             # Utilities
│   │   │   ├── api.js
│   │   │   └── utils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL=postgresql://financequest:financequest123@localhost:5432/financequest
SECRET_KEY=your-secret-key-change-in-production-min-32-characters
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**Important**: Always use a strong, random SECRET_KEY in production!

### Frontend Configuration

The frontend is configured to proxy API requests to `http://localhost:8000` in development mode. This is set in `vite.config.js`.

For production, update the `API_BASE_URL` in `src/lib/api.js`.

## 🚢 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Use the provided Dockerfile for containerized deployment
3. Run database migrations: `alembic upgrade head`
4. Start the server: `uvicorn app.main:app --host 0.0.0.0 --port 8000`

Recommended platforms:
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean

### Frontend Deployment

1. Build the production bundle:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting platform

Recommended platforms:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### Database Connection Issues

If you can't connect to PostgreSQL:
- Ensure PostgreSQL is running: `pg_ctl status`
- Check your DATABASE_URL in `.env`
- Verify database exists: `psql -l`
- Check firewall settings

### Frontend Not Loading

If the frontend doesn't load:
- Ensure backend is running on port 8000
- Check CORS settings in `backend/app/main.py`
- Clear browser cache
- Check console for errors

### Docker Issues

If Docker containers won't start:
- Ensure Docker is running
- Check port availability (5432, 8000, 5173)
- Run `docker-compose down -v` and try again
- Check logs: `docker-compose logs`

## 📧 Contact

For questions or support, please open an issue on GitHub.

## 🙏 Acknowledgments

- Built with [FastAPI](https://fastapi.tiangolo.com/)
- UI components from [ShadCN UI](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)

---

Made with ❤️ and ☕ by the FinanceQuest team

**Happy Tracking! 🎮💰**




