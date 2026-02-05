# 💰 Expense Tracker - MERN Stack Application

A comprehensive financial tracking application built with the MERN stack (MongoDB, Express, React, Node.js) that allows users to track their incomes and expenses with a beautiful UI and insightful visualizations.

![Expense Tracker App](./Frontend/public/4.png)

## ✨ Features

- **User Authentication** - Secure registration and login system
- **Interactive Dashboard** - Visualize your financial data with charts and statistics
- **Income & Expense Tracking** - Add, view, and delete both income and expense entries
- **Transaction History** - Track your recent financial activities
- **Category Management** - Organize transactions by categories
- **Responsive Design** - Works on desktop and mobile devices
- **Real-time Updates** - Data updates immediately when changes are made

## 🏗️ Tech Stack

### Frontend
- React.js 18
- Styled Components
- Chart.js & React-Chartjs-2
- Axios for API calls
- React Router v6
- Moment.js for date formatting

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose ODM
- JSON Web Token (JWT) for authentication
- Bcryptjs for password hashing
- CORS for cross-origin resource sharing

## 📁 Project Structure

```
expense-tracker/
├── Frontend/                 # React frontend application
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── 4.png
│   └── src/
│       ├── Components/       # React components
│       │   ├── Button/
│       │   ├── Chart/
│       │   ├── Dashboard/
│       │   ├── Expenses/
│       │   ├── Form/
│       │   ├── History/
│       │   ├── IncomeItem/
│       │   ├── Incomes/
│       │   ├── Login/
│       │   ├── Navigation/
│       │   ├── Orb/
│       │   └── Register/
│       ├── Context/          # Global state management
│       ├── Styles/           # Global styles
│       ├── Utils/            # Utility functions
│       ├── img/              # Image assets
│       ├── App.js            # Main application component
│       └── index.js          # Entry point
├── Backend/                  # Express backend API
│   ├── controllers/          # Route controllers
│   │   ├── auth.js
│   │   ├── expense.js
│   │   └── income.js
│   ├── db/                   # Database connection
│   │   └── db.js
│   ├── middleware/           # Custom middleware
│   │   └── auth.js
│   ├── models/               # MongoDB schemas
│   │   ├── expenseModel.js
│   │   ├── incomeModel.js
│   │   └── userModel.js
│   ├── routes/               # API routes
│   │   ├── auth.js
│   │   └── transactions.js
│   ├── .env.example          # Environment variables template
│   ├── app.js                # Express app configuration
│   └── package.json
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB database (local or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   ```

2. **Set up the Backend**
   ```bash
   cd Backend
   npm install
   
   # Create .env file from example
   cp .env.example .env
   
   # Edit .env with your configuration
   # - MONGO_URL: Your MongoDB connection string
   # - JWT_SECRET: A strong random string
   # - PORT: (optional) defaults to 5000
   ```

3. **Set up the Frontend**
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the Application

1. **Start the Backend server**
   ```bash
   cd Backend
   npm run dev  # For development with nodemon
   # OR
   npm start    # For production
   ```

2. **Start the Frontend (in a new terminal)**
   ```bash
   cd Frontend
   npm start
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/v1/register` | Register new user | `{username, email, password}` |
| POST | `/api/v1/login` | User login | `{email, password}` |
| GET | `/api/v1/me` | Get current user | Bearer token required |

### Income Routes (Protected)

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/v1/add-income` | Add new income | `{title, amount, category, description, date}` |
| GET | `/api/v1/get-incomes` | Get all incomes | - |
| DELETE | `/api/v1/delete-income/:id` | Delete income | - |

### Expense Routes (Protected)

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/v1/add-expense` | Add new expense | `{title, amount, category, description, date}` |
| GET | `/api/v1/get-expenses` | Get all expenses | - |
| DELETE | `/api/v1/delete-expense/:id` | Delete expense | - |

### API Response Examples

**Success Response:**
```json
{
  "message": "Income added successfully",
  "data": {
    "_id": "...",
    "title": "Salary",
    "amount": 5000,
    "category": "Salary",
    "description": "Monthly salary",
    "date": "2024-01-15",
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

**Error Response:**
```json
{
  "message": "All fields required!"
}
```

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes with auth middleware
- Secure token storage in localStorage
- CORS configuration for controlled access

## 🎨 UI Components

### Main Components
- **Dashboard** - Financial overview with balance, income, and expense summaries
- **Incomes** - List of all income entries with delete option
- **Expenses** - List of all expense entries with delete option
- **History** - Recent transactions across all categories
- **Login/Register** - User authentication forms

### State Management
React Context API provides global state management for:
- Authentication state (user, token)
- Income transactions
- Expense transactions
- Error handling

## 🛠️ Development

### Code Linting
```bash
cd Frontend
npm run lint
```

### Build for Production
```bash
cd Frontend
npm run build
```

## 📦 Dependencies

### Backend Dependencies
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `nodemon` - Development server

### Frontend Dependencies
- `react` - UI library
- `react-dom` - React DOM rendering
- `react-router-dom` - Client-side routing
- `styled-components` - CSS-in-JS styling
- `axios` - HTTP client
- `chart.js` & `react-chartjs-2` - Charts
- `moment` - Date handling
- `react-datepicker` - Date picker component

## 🔮 Future Enhancements

- [ ] Budget planning features
- [ ] Financial goals tracking
- [ ] Export data (CSV/PDF)
- [ ] Dark mode support
- [ ] Multiple currency support
- [ ] Recurring transactions
- [ ] Transaction categories analytics
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thanks to all contributors
- Inspired by modern expense tracking apps
- Built with ❤️ using MERN Stack

---

**⭐ Star this repo if you found it helpful!**
