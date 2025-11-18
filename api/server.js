const express = require("express");
const app = express();
const port = 8080;

app.get("/api/health", (req, res) => {
  res.json({ status: "API OK", timestamp: new Date() });
});

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
