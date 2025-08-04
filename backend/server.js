const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware - Think of these as "helpers" that process requests
app.use(express.json()); // Helps read JSON data from frontend
app.use(cors()); // Allows your React app to connect to this backend

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ngo-portal', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.log('❌ MongoDB connection error:', err));

// User Schema - This defines what our user data looks like
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true }, // Make email unique to avoid duplicates
  referralCode: { type: String, unique: true }, // Make referralCode unique
  donationsRaised: Number,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);

// ==== API ROUTES ====

// POST /api/login - Dummy login (no password checking)
app.post('/api/login', async (req, res) => {
  try {
    const { email } = req.body;
    
    console.log('Login attempt for:', email); // Add this line to see what's happening
    
    // Find user by email or create dummy response
    let user = await User.findOne({ email });
    
    if (!user) {
      console.log('User not found, creating new user...'); // Add this line
      
      // If user doesn't exist, create one with dummy data
      user = new User({
        name: "John Doe",
        email: email,
        referralCode: "johndoe" + Date.now(), // Make referralCode unique with timestamp
        donationsRaised: 15750
      });
      
      // Add this to see if save is successful
      const savedUser = await user.save();
      console.log('✅ New user saved with ID:', savedUser._id);
    }
    
    res.json({
      success: true,
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
        referralCode: user.referralCode,
        donationsRaised: user.donationsRaised
      }
    });
    
  } catch (error) {
    console.log('❌ Login error:', error); // Add this line to see errors
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /api/dashboard - Get user dashboard data
app.get('/api/dashboard', async (req, res) => {
  try {
    // For now, return dummy data
    // In real app, you'd get user ID from login token
    const user = await User.findOne().sort({ createdAt: -1 }); // Get latest user
    
    if (!user) {
      // If no users exist, return default dummy data
      return res.json({
        name: "Demo User",
        referralCode: "demo2025",
        donationsRaised: 12500
      });
    }
    
    res.json({
      name: user.name,
      referralCode: user.referralCode,
      donationsRaised: user.donationsRaised
    });
    
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/leaderboard - Get leaderboard data
app.get('/api/leaderboard', async (req, res) => {
  try {
    // Get all users sorted by donations (highest first)
    const users = await User.find()
      .sort({ donationsRaised: -1 })
      .select('name referralCode donationsRaised'); // Only get these fields
    
    // If no users exist, return dummy leaderboard
    if (users.length === 0) {
      return res.json([
        { name: "Alice Johnson", referralCode: "alice2025", donationsRaised: 25000, rank: 1 },
        { name: "Bob Smith", referralCode: "bob2025", donationsRaised: 18500, rank: 2 },
        { name: "Carol Davis", referralCode: "carol2025", donationsRaised: 15750, rank: 3 },
        { name: "David Wilson", referralCode: "david2025", donationsRaised: 12300, rank: 4 },
        { name: "Eva Brown", referralCode: "eva2025", donationsRaised: 9800, rank: 5 }
      ]);
    }
    
    // Add rank to each user
    const leaderboard = users.map((user, index) => ({
      name: user.name,
      referralCode: user.referralCode,
      donationsRaised: user.donationsRaised,
      rank: index + 1
    }));
    
    res.json(leaderboard);
    
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Test route to check if server is working
app.get('/api/test', (req, res) => {
  res.json({ message: "🚀 NGO Backend is working!" });
});

// ADD THIS: Simple route to check saved users
app.get('/api/check-users', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ totalUsers: users.length, users: users });
  } catch (error) {
    res.status(500).json({ message: "Error checking users" });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Test your API at: http://localhost:${PORT}/api/test`);
  console.log(`👥 Check saved users at: http://localhost:${PORT}/api/check-users`);  // Add this line
});

// ==== FOR YOUR LEARNING ====
// This server does exactly what your assignment needs:
// 1. Dummy login (no real auth)
// 2. Returns user data for dashboard
// 3. Returns leaderboard data
// 4. Stores data in MongoDB
// 5. Can be tested with Postman