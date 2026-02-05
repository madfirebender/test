const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
const PORT = 3000;
const TOKEN = "cdcf4005d86db6";

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/lookup", async (req, res) => {
  const ip = req.body.ip;
  if (!ip) return res.json({ error: "IP address required" });

  try {
    const response = await fetch(`https://ipinfo.io/${ip}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    const data = await response.json();
    res.json(data);
  } catch {
    res.json({ error: "Failed to fetch IP info" });
  }
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`),
);
