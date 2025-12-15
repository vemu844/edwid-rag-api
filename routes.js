const express = require("express");
const router = express.Router();
const { ingestNews } = require("../controllers/ingest.controller");

router.post("/", ingestNews);

module.exports = router;
