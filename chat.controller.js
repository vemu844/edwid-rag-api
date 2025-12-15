exports.chat = async (req, res) => {
  const { sessionId, query } = req.body;

  res.json({
    sessionId,
    answer: `Mock AI response for query: ${query}`
  });
};