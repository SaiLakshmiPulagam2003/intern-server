// server/index.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());

app.get("/api/dashboard", (req, res) => {
  res.json({
    name: "Sai Laxmi",
    referralCode: "sailaxmi2025",
    donationsRaised: 15000,
    rewards: ["T-shirt", "Certificate", "Sticker Pack"],
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
