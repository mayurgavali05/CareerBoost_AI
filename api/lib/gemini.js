import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const callGemini = async (prompt) => {
  const result = await model.generateContent(prompt);
  const response = await result.response;
  let text = response.text();
  // Clean markdown JSON formatting if Gemini adds it
  return text.replace(/```json/g, "").replace(/```/g, "").trim();
};
