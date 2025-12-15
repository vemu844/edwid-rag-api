const express = require("express");
const router = express.Router();
const { getHistory, clearHistory } = require("../controllers/history.controller");

router.get("/:sessionId", getHistory);
router.delete("/:sessionId", clearHistory);

module.exports = router;