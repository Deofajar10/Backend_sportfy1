const express = require('express');
const cors = require('cors');

// Import Routes
const authRoutes = require('./src/routes/authRoutes');
const courtRoutes = require('./src/routes/courtRoutes');
const bookingRoutes = require('./src/routes/bookingRoutes');
const matchRoutes = require('./src/routes/matchRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// --- REGISTER ROUTES ---
// Semua URL akan otomatis diawali dengan prefix ini
app.use('/api/auth', authRoutes);
app.use('/api/courts', courtRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/matches', matchRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Server Sportfy is Running!');
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server Sportfy berjalan rapi di http://localhost:${PORT}`);
});