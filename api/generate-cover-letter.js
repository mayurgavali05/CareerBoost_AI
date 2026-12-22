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
    const { resume, jd, tone, hook } = req.body;
    if (!resume || !jd) {
      return res.status(400).json({ error: 'Missing resume or jd' });
    }

    const prompt = `Act as an elite "Anti-Gravity" Career Strategist. Your mission is to transform a candidate's resume data into three high-octane, personalized pitch cover letters (Sniper, Enthusiast, and Specialist) that defy traditional, boring cover letter standards.

    CONTEXT:
    Candidate Resume: ${JSON.stringify(resume)}
    Target Job Description: ${jd}
    Tone Profile: ${tone}/100 (Scale 0-100: 0=Sharp & Corporate, 100=Bold & Disruptive)
    Opening Hook Style: ${hook} (Storyteller, Fact-Slayer, or Bold Visionary)

    TASK:
    Generate exactly 3 variations of the cover letter:
    1. Sniper: Highly targeted, metric-driven, laser-focused on matching resume achievements to the top 2 pain points of the job description.
    2. Enthusiast: Passionate, highly aligned to company culture/mission, conversational yet extremely persuasive.
    3. Specialist: Emphasizes domain technical expertise, tech stack mastery, and specific project engineering.

    OUTPUT FORMAT:
    Return ONLY a raw JSON object with this exact structure:
    {
      "sniper": "Sniper cover letter text content...",
      "enthusiast": "Enthusiast cover letter text content...",
      "specialist": "Specialist cover letter text content..."
    }`;

    const dataText = await callGemini(prompt);
    const parsedData = JSON.parse(dataText);
    return res.status(200).json(parsedData);
  } catch (e) {
    console.error("API Error generate-cover-letter:", e);
    return res.status(500).json({ error: "Letter generation failed", message: e.message });
  }
}
