// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import connectDB from './src/db/db.js';

// Routes
import museumRoutes from './src/routes/museums.route.js';
import bookingRoutes from './src/routes/bookings.route.js';
import paymentRoutes from './src/routes/payments.route.js';
import userRoutes from './src/routes/users.route.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

// DB connect
await connectDB();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Health check
app.get('/health', (req, res) => res.json({ status: 'OK', time: new Date().toISOString() }));

// Routes
app.use('/api/museums', museumRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/users', userRoutes);

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`📊 Health: http://localhost:${port}/health`);
});