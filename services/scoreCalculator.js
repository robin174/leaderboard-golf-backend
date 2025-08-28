const { calculateStartingPoints } = require('../utils/helpers');

function calculateStats(players) {
  // First pass: compute core metrics
  const enriched = players.map(player => {
    const scores = player.roundsPlayed.map(r => r.score);
    const totalRounds = scores.length;
    const totalScore = scores.reduce((sum, s) => sum + s, 0);
    const averageScore = totalRounds
      ? Math.round((totalScore / totalRounds) * 100) / 100
      : 0;
    const qualified = totalRounds >= 3;
    const goatPoints = qualified ? Math.round(averageScore * 100) : null;

    return {
      name: player.name,
      rounds: totalRounds,
      totalScore,
      averageScore,
      qualified,
      goatPoints,
      roundsPlayed: player.roundsPlayed,
      roundsPlayedFinal: player.finalScore ? [player.finalScore] : [],
      finalScoreRaw: player.finalScore?.score ?? null
    };
  });

  // Find lowest goatPoints among qualified players
  const qualifiedPlayers = enriched.filter(p => p.qualified && typeof p.goatPoints === 'number');
  const lowestGoatPoints = qualifiedPlayers.length
    ? Math.min(...qualifiedPlayers.map(p => p.goatPoints))
    : 0;

  // Second pass: add gaps, allocated shots, final score adjusted
  const finalData = enriched.map(player => {
    const goatGapToLeader =
      player.qualified && typeof player.goatPoints === 'number'
        ? player.goatPoints - lowestGoatPoints
        : null;

    const allocatedShots =
      goatGapToLeader !== null
        ? calculateStartingPoints(goatGapToLeader)
        : null;

    const finalScoreAdjusted =
      typeof player.finalScoreRaw === 'number' && allocatedShots !== null
        ? Math.round((player.finalScoreRaw + allocatedShots) * 10) / 10
        : null;

    return {
      ...player,
      goatGapToLeader,
      allocatedShots,
      finalScoreAdjusted
    };
  });

  // Final sort: October players first, then by finalScoreAdjusted DESC
  const fullySorted = finalData.sort((a, b) => {
    const aPlayedFinal = typeof a.finalScoreRaw === 'number';
    const bPlayedFinal = typeof b.finalScoreRaw === 'number';

    if (aPlayedFinal && !bPlayedFinal) return -1;
    if (!aPlayedFinal && bPlayedFinal) return 1;

    if (aPlayedFinal && bPlayedFinal) {
      return b.finalScoreAdjusted - a.finalScoreAdjusted;
    }

    return 0; // maintain original order otherwise
  });

  return fullySorted;
}

module.exports = { calculateStats };