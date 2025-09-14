import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Endpoint: Follower Count
app.get("/followers/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const response = await axios.get(
      `https://friends.roblox.com/v1/users/${userId}/followers/count`
    );
    res.json({ userId, count: response.data.count });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Fehler beim Abrufen der Follower" });
  }
});

// Endpoint: Username -> UserId
app.get("/userid/:username", async (req, res) => {
  const { username } = req.params;
  try {
    const response = await axios.post(
      "https://users.roblox.com/v1/usernames/users",
      { usernames: [username] },
      { headers: { "Content-Type": "application/json" } }
    );

    if (response.data.data && response.data.data.length > 0) {
      res.json({
        username,
        userId: response.data.data[0].id
      });
    } else {
      res.status(404).json({ error: "Benutzer nicht gefunden" });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Fehler beim Abrufen der UserId" });
  }
});

app.listen(PORT, () => {
  console.log(`Follower API läuft auf http://localhost:${PORT}`);
});
