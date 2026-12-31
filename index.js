const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "aether-fanguard-2027";

app.get("/", (req, res) => {
  res.send("AETHER FANGUARD SERVER AKTIF");
});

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
  console.log("Pesan WhatsApp diterima:", req.body);
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log("AETHER FANGUARD aktif di port " + PORT);
});
