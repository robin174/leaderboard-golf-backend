# Golf League API 🏌️‍♂️

A Node.js backend API that connects to Airtable to calculate and serve golf league stats, leaderboards, and final round results. This project is designed to support a WordPress frontend or other consumers via JSON endpoints.

---

## 🚀 Features

- Connects to Airtable to fetch raw golf scores
- Calculates:
  - Total number of rounds recorded
  - Total score recorded
  - Average score of rounds
  - Qualification status (minimum 3 rounds) 
  - Total GOAT points allocated (based on average score × 100, if qualified)
  - Summary of each round recorded (month and score)
  - Summary of October round recorded
  - finalScoreRaw (to finalise)
  - goatGapToLeader (to finalise)
  - allocatedShots (to finalise)
  - finalScoreAdsjusted (to finalise)
- Conditional sorting (October round results come first if present)
- Clean JSON API structure ready for frontend consumption

---

## 📁 Project Structure

```
golf-api/
├── routes/
│   └── leaderboard.js          # Express route for leaderboard
│
├── services/
│   ├── airtableService.js      # Fetch + parse Airtable data
│   └── scoreCalculator.js      # Business logic (scores, goat points, etc.)
│
├── utils/
│   └── helpers.js              # calculateStartingPoints, small utils
│
├── .env                        # Airtable keys (ignored)
├── .gitignore                  # Ignore node_modules, .env, etc.
├── package.json                # npm dependencies and scripts
├── README.md                   # Documentation
└── server.js                   # Express server entry point
```

---

## 🔧 Getting Started

### 1. Clone the repo

```
git clone https://github.com/your-username/leaderboard-golf-backend.git
cd leaderboard-golf-backend
```

### 2. Install dependencies

```
npm install
```

### 3. Set up your .env

Create a `.env` file in the root with the following values

```
AIRTABLE_API_KEY=your_airtable_api_key
AIRTABLE_BASE_ID=your_base_id
AIRTABLE_TABLE_NAME=Scores2025
```

You can switch the table name dynamically via the route (/api/leaderboard/2024, /2025, etc.)

### 3. Run the server

```
node server.js
```

API available at:
[http://localhost:3000/api/leaderboard/:year](http://localhost:3000/api/leaderboard/:year)