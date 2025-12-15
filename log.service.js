const db = require("../db/sql");

exports.saveLog = async (sessionId, query, answer) => {
  await db.query(
    "INSERT INTO logs (session_id, user_query, llm_response) VALUES ($1,$2,$3)",
    [sessionId, query, answer]
  );
};