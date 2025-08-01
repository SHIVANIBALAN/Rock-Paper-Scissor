const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'sql12.freesqldatabase.com',
  user: process.env.DB_USER || ' sql12792852',
  password: process.env.DB_PASSWORD || 'X4MtBhWG4n',
  database: process.env.DB_NAME || ' sql12792852',
  port: process.env.DB_PORT || 3306,
});

// Connect to DB
db.connect(err => {
  if (err) {
    console.error('❌ Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

// API route to insert game result
app.post('/api/results', (req, res) => {
  const { player_name, user_choice, computer_choice, result } = req.body;
  console.log("📥 Incoming game result:", req.body);

  // Validate input
  if (!player_name || !user_choice || !computer_choice || !result) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const sql = `
    INSERT INTO game_results (player_name, user_choice, computer_choice, result)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [player_name, user_choice, computer_choice, result], (err, data) => {
    if (err) {
      console.error("❌ Error inserting result:", err);
      return res.status(500).json({ error: "Database error." });
    }
    console.log("✅ Game result inserted");
    res.status(201).json({ message: "Game result saved!" });
  });
});

// Optional: Route to fetch game history
app.get('/api/results', (req, res) => {
  db.query('SELECT * FROM game_results ORDER BY played_at DESC', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch data' });
    }
    res.json(results);
  });
});

// Server running
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});