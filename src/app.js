require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

// Import routes
const userRoutes = require('./routes/User');
const storeRoutes = require('./routes/Store');
const productRoutes = require('./routes/Product');
const orderRoutes = require('./routes/Order');
const orderItemRoutes = require('./routes/orderItem');
const payoutRoutes = require('./routes/Payout');

// Middlewares
const { authMiddleware } = require('./middleware/auth');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Next.js frontend
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());


//    let users = [];
//  app.post('/register', (req, res) => { 
//   const { username, password } = req.body;
//    const existingUser = users.find(user => user.username === username);
//   if (existingUser) { 
//   return res.status(400).send('User already exists'); 
//  }

//   users.push({ username, password }); 
//   return res.status(201).send('User registered successfully'); 

// });
// Public routes (Register / Login)
app.use('/api/users', userRoutes);

// Protected routes (auth + optional role)
app.use('/api/stores', storeRoutes);       // storeRoutes جوه فيه authMiddleware
app.use('/api/products', productRoutes);   // productRoutes جوه فيه authMiddleware
app.use('/api/orders', orderRoutes);       // orderRoutes جوه فيه authMiddleware
app.use('/api/order-items', orderItemRoutes); // orderItemRoutes جوه فيه authMiddleware
app.use('/api/payouts', payoutRoutes);    // payoutRoutes جوه فيه authMiddleware

// Default route
app.get('/', (req, res) => res.send('Multi-Vendor Marketplace API is running'));

// Global error handler (4 params مهم)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Something went wrong' });
});

module.exports = app;
