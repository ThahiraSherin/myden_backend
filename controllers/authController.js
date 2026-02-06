const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../utils/config");

//Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, JWT_SECRET, 
        { expiresIn : JWT_EXPIRES_IN });
};

//Register 
const register = async (req, res ,next) => {
    const { name, email, password, role } = req.body;

    try {
        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({ name, email, password, role });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,    
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        next(error);
    }
};

//Login
const login = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email }).select('+password');

        if(!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isMatch = await user.comparePassword(password);

        if(!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    }
    catch (error) {
        next(error);
    }   
};

//Dashboard
const getDashboard = async (req, res) => {
    try {
        res.json({ message: "Welcome to Dashboard" });
    }
    catch (error) {
        next(error);
    }
};

//Dashboard Data
const getDashboardData = async (req, res) => {
  try {
    
    const stats = [
      { title: "Policy", value: 52 },
      { title: "Corporates", value: 34 },
      { title: "Employees", value: 62951 },
      { title: "Lives", value: 182172 },
      { title: "Insurer", value: 10 },
      { title: "Payer", value: 9 },
    ];

    const rows = [
      {
        date: "2025-10-27",
        policies: 52,
        corporates: 34,
        active: 61751,
        inactive: 1200,
        total: 62951,
        lives: 182172,
      },
      {
        date: "2025-10-26",
        policies: 52,
        corporates: 34,
        active: 61751,
        inactive: 1200,
        total: 62951,
        lives: 182172,
      },
    {
        date: "2025-10-26",
        policies: 52,
        corporates: 34,
        active: 61751,
        inactive: 1200,
        total: 62951,
        lives: 182172,
      },
    {
        date: "2025-10-26",
        policies: 52,
        corporates: 34,
        active: 61751,
        inactive: 1200,
        total: 62951,
        lives: 182172,
      },
    {
        date: "2025-10-26",
        policies: 52,
        corporates: 34,
        active: 61751,
        inactive: 1200,
        total: 62951,
        lives: 182172,
      },
    {
        date: "2025-10-26",
        policies: 52,
        corporates: 34,
        active: 61751,
        inactive: 1200,
        total: 62951,
        lives: 182172,
      },
    ];

    res.json({
      stats,
      rows,
      user: req.user, // comes from auth middleware
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load dashboard data" });
  }
};

module.exports = {
    register,
    login,
    getDashboard,
    getDashboardData
};