const express = require("express");
const ingestRoutes = require("./routes/ingest.routes");
const chatRoutes = require("./routes/chat.routes");
const historyRoutes = require("./routes/history.routes");

const app = express();
app.use(express.json());

app.use("/ingest", ingestRoutes);
app.use("/chat", chatRoutes);
app.use("/history", historyRoutes);

module.exports = app;