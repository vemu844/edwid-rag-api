const news = require("../data/news.json");

exports.ingestNews = async (req, res) => {
  res.json({
    message: "News ingested",
    total: news.length
  });
};
