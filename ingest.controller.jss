const news = require("../data/news.json");
const { getEmbedding } = require("../services/embedding.service");
const { initCollection, upsertVector } = require("../services/vectordb.service");

exports.ingestNews = async (req, res) => {
  await initCollection();

  for (const item of news) {
    const embedding = await getEmbedding(item.content);
    await upsertVector(item.id, embedding, {
      title: item.title,
      content: item.content
    });
  }

  res.json({
    message: "News ingested into Vector DB",
    count: news.length
  });
};
