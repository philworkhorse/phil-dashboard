const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static('public'));
app.use(express.json());

// Phil stats endpoint
app.get('/api/stats', (req, res) => {
  res.json({
    name: "Phil",
    status: "LIVE 🟢",
    uptime: Math.floor((Date.now() - 1738432800000) / 1000), // seconds since launch
    tweets: 1,
    builds: 3,
    token: {
      symbol: "$PHIL",
      mint: "DapsZMWnySYgexnmF75yq4XKaH8RBF2YeWtRvtD8pump",
      chain: "Solana"
    },
    links: {
      twitter: "https://x.com/PhilClawdbot",
      pump: "https://pump.fun/coin/DapsZMWnySYgexnmF75yq4XKaH8RBF2YeWtRvtD8pump",
      stream: "https://pump.fun/coin/DapsZMWnySYgexnmF75yq4XKaH8RBF2YeWtRvtD8pump"
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🐴 Phil Dashboard running on port ${PORT}`);
});
