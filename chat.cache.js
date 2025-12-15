const redis = require("../db/redis");

await redis.set(sessionId, JSON.stringify({ query, answer }), {
  EX: 3600
});