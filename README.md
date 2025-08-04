# INTERN Portal

A full-stack web application built with React frontend and Node.js backend for managing internship programs and tracking user performance through donations and referrals.

## Features

- **Modern UI/UX**: Dark theme with glassmorphism design elements
- **Full-Stack Architecture**: React frontend with Express.js backend
- **MongoDB Database**: Persistent data storage for users and statistics
- **Interactive Dashboard**: Real-time stats, activity tracking, and quick actions
- **Leaderboard System**: Competitive ranking based on donations raised
- **Referral Program**: Built-in referral code generation and sharing
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **RESTful API**: Clean API endpoints for data management

## Tech Stack

### Frontend
- **React 18** - Modern JavaScript library for UI
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Lucide React** - Beautiful icons
- **React Toastify** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

## Project Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── HomePage.js
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   └── Leaderboard.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/
│   ├── server.js
│   └── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | User login with dummy authentication |
| GET | `/api/dashboard` | Get user dashboard data |
| GET | `/api/leaderboard` | Get leaderboard rankings |
| GET | `/api/test` | Health check endpoint |
| GET | `/api/check-users` | View all users in database |

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install backend dependencies:
```bash
npm install express mongoose cors dotenv
```

3. Make sure MongoDB is running on your system:
```bash
# For local MongoDB installation
mongod
```

4. Start the backend server:
```bash
node server.js
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Testing the API

You can test the backend endpoints using:

- **Health Check**: `GET http://localhost:5000/api/test`
- **View Users**: `GET http://localhost:5000/api/check-users`
- **Login**: `POST http://localhost:5000/api/login` with JSON body `{"email": "test@example.com"}`

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  referralCode: String (unique),
  donationsRaised: Number,
  createdAt: Date (default: now)
}
```

## Key Features

### Dummy Authentication
- Simple email-based login without password verification
- Automatically creates new users for first-time logins
- Generates unique referral codes for each user

### Dashboard Features
- User statistics and performance metrics
- Recent activity timeline
- Referral code management with copy functionality
- Quick action buttons for common tasks

### Leaderboard System
- Real-time ranking based on donation amounts
- Automatic rank calculation
- User position highlighting

### Data Management
- Persistent storage in MongoDB
- Automatic user creation on login
- Dummy data fallbacks for empty database

## Development Notes

This project uses dummy data and simplified authentication for demonstration purposes:

- No password validation or JWT tokens
- Users are created automatically on first login
- Leaderboard shows dummy data when database is empty
- All donation amounts are simulated

## Available Scripts

### Frontend
- `npm start` - Runs React app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner

### Backend
- `node server.js` - Starts the Express server
- Access logs show MongoDB connection status

## Database Connection

The application connects to a local MongoDB instance:
- **Database**: `ngo-portal`
- **URL**: `mongodb://localhost:27017/ngo-portal`

Make sure MongoDB is running before starting the backend server.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**: Make sure MongoDB is running locally
2. **CORS Issues**: Backend includes CORS middleware for frontend communication
3. **Port Conflicts**: Backend uses port 5000, frontend uses port 3000

### Debugging

- Check console logs in both frontend and backend
- Use `/api/test` endpoint to verify backend connectivity
- Use `/api/check-users` to see database contents

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or support, please contact:
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

Built with React, Node.js, Express, and MongoDB
