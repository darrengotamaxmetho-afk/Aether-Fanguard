const express = require("express");

const app = express();
app.use(express.json());

const VERIFY_TOKEN = "AETHER_FANGUARD_2027";

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  res.sendStatus(403);
});

app.post("/webhook", (req, res) => {
  console.log("Pesan WhatsApp diterima");
  res.sendStatus(200);
});

app.get("/", (req, res) => {
  res.send("AETHER FANGUARD SERVER ONLINE");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("AETHER FANGUARD berjalan di port " + PORT);
});
