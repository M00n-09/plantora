const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const plantRoutes = require('./routes/plants');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/plants', plantRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Plantora Backend is running! 🌱' });
});

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});