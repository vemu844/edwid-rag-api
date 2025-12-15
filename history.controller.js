exports.getHistory = async (req, res) => {
  res.json({ history: [] });
};

exports.clearHistory = async (req, res) => {
  res.json({ message: "History cleared" });
};