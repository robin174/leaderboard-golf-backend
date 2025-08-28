const Airtable = require('airtable');
require('dotenv').config();

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(process.env.AIRTABLE_BASE_ID);

const TABLES_BY_YEAR = {
  "2024": "Season24LiveData",
  "2025": "Season25LiveData"
};

function fetchScores(year) {
  const tableName = TABLES_BY_YEAR[year];

  if (!tableName) {
    throw new Error(`Unsupported year: ${year}`);
  }

  return base(tableName).select({}).all().then(records => {
    return records.map(record => {
      const fields = record.fields;

      const roundsPlayed = Object.keys(fields)
        .filter(key => key.startsWith('Score') && key !== 'ScoreOct')
        .map(key => ({
          round: key,
          score: fields[key]
        }))
        .filter(r => typeof r.score === 'number');

      const finalScore = typeof fields['ScoreOct'] === 'number'
        ? { round: 'ScoreOct', score: fields['ScoreOct'] }
        : null;

      return {
        name: fields['Name'],
        roundsPlayed,
        finalScore
      };
    });
  });
}
module.exports = { fetchScores };