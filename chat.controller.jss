const { getEmbedding } = require("../services/embedding.service");
const { searchVector } = require("../services/vectordb.service");

exports.chat = async (req, res) => {
  const { sessionId, query } = req.body;

  const queryEmbedding = await getEmbedding(query);
  const results = await searchVector(queryEmbedding);

  const context = results
    .map(r => r.payload.content)
    .join("\n");

  res.json({
    sessionId,
    answer: `Context-based answer:\n${context}`
  });
};
