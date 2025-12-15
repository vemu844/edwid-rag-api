const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({ url: "http://localhost:6333" });
const COLLECTION = "news";

exports.initCollection = async () => {
  try {
    await client.createCollection(COLLECTION, {
      vectors: { size: 384, distance: "Cosine" }
    });
  } catch (e) {
    // already exists
  }
};

exports.upsertVector = async (id, vector, payload) => {
  await client.upsert(COLLECTION, {
    points: [
      {
        id,
        vector,
        payload
      }
    ]
  });
};

exports.searchVector = async (vector) => {
  return await client.search(COLLECTION, {
    vector,
    limit: 3
  });
};
