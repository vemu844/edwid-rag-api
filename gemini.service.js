const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateAnswer = async (context, query) => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
Use the below news context to answer the question.

Context:
${context}

Question:
${query}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};
