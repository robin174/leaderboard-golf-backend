const express = require('express');
const router = express.Router();
const { fetchScores } = require('../services/airtableService');
const { calculateStats } = require('../services/scoreCalculator');

router.get('/:year', async (req, res) => {
  const { year } = req.params;

  try {
    const rawScores = await fetchScores(year);
    const leaderboard = calculateStats(rawScores);
    res.json(leaderboard);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: `Failed to fetch leaderboard for ${year}` });
  }
});

module.exports = router;