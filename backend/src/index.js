import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
  })
);

app.get("/api/items", (_req, res) => {
  res.json([
    { id: 1, name: "Widget", description: "A useful widget for everyday tasks" },
    { id: 2, name: "Gadget", description: "An innovative gadget with smart features" },
    { id: 3, name: "Doohickey", description: "A versatile doohickey for all occasions" },
  ]);
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
