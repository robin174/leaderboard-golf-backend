const express = require('express');
const cors = require('cors');
require('dotenv').config();

const leaderboardRoute = require('./routes/leaderboard');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use('/api/leaderboard', leaderboardRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// This is the pure JSON backend
// node server.js
// 2024 sample endpoint: http://localhost:3000/api/leaderboard/2024/
// 2025 sample endpoint: http://localhost:3000/api/leaderboard/2025/