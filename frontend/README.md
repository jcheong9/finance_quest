# FinanceQuest Frontend

React-based frontend for the FinanceQuest gamified personal finance application.

## Features

- Modern, responsive UI with Tailwind CSS
- ShadCN UI components
- Real-time dashboard with charts
- Transaction management
- Financial goals tracking
- Leaderboard and achievements
- JWT authentication

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will be available at http://localhost:5173

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # ShadCN UI components
│   │   ├── Layout.jsx       # Main layout
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Goals.jsx
│   │   └── Leaderboard.jsx
│   ├── store/
│   │   └── useAuthStore.js  # Zustand store
│   ├── lib/
│   │   ├── api.js           # API client
│   │   └── utils.js         # Utilities
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Technologies

- **React 18**: UI library
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **ShadCN UI**: Component library
- **Recharts**: Data visualization
- **Zustand**: State management
- **React Router**: Routing
- **Axios**: HTTP client

## Environment Variables

The frontend proxies API requests to `http://localhost:8000` in development.

For production, update `API_BASE_URL` in `src/lib/api.js`.





