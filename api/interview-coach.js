import { callGemini } from "./lib/gemini.js";

export default async function handler(req, res) {
  // CORS Configuration
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { question, answer, type } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: 'Missing question or answer' });
    }

    const prompt = `Act as an Elite Tech Recruiter and Executive Interview Coach. Evaluate the candidate's response to this interview question:
    Question: "${question}"
    Candidate Response: "${answer}"
    Challenge Category: ${type || 'behavioral'}

    TASK:
    1. Evaluate the answer's structure, clarity, word density, and filler word control.
    2. Conduct a STAR Method (Situation, Task, Action, Result) breakdown.
    3. Generate a confidence score (0-100).
    4. Provide 3 targeted, actionable improvement tips.

    OUTPUT FORMAT:
    Return ONLY a raw JSON object with this exact structure:
    {
      "score": 85,
      "evaluation": "Overall evaluation summary of candidate's delivery...",
      "tips": ["tip1", "tip2", "tip3"],
      "starAnalysis": {
        "s": "Situation breakdown details...",
        "t": "Task breakdown details...",
        "a": "Action breakdown details...",
        "r": "Result breakdown details..."
      }
    }`;

    const dataText = await callGemini(prompt);
    const parsedData = JSON.parse(dataText);
    return res.status(200).json(parsedData);
  } catch (e) {
    console.error("API Error interview-coach:", e);
    return res.status(500).json({ error: "Evaluation failed", message: e.message });
  }
}
