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
    const { topic, style, tone } = req.body;
    if (!topic || !style) {
      return res.status(400).json({ error: 'Missing topic or style' });
    }

    const prompt = `Act as an elite LinkedIn Growth Strategist and Content Writer. Create a high-converting LinkedIn post based on this configuration:
    Topic: ${topic}
    Style: ${style} (Achievement, Hard Lesson, Hot Take, Value Drop)
    Tone level: ${tone}/100 (Scale 0-100: 0=Professional, 100=Relatable/Human)

    TASK:
    1. Write three high-impact "Hook Templates" for this post:
       - Contrarian (challenging industry norms)
       - The Story Start (personal/narrative visual hook)
       - The Data Reveal (percentage, metric or data-driven hook)
    2. Write a highly structured body copy using short sentences and spacing. Integrate appropriate double line breaks (\n\n) every 1-2 sentences for mobile readability. Avoid long blocks of text.
    3. Suggest 5 context-relevant hashtags.
    4. Inject style-matching emojis (Achievement = 🚀, Lesson = 💡, Opinion = 🎤, Value Drop = 📚).

    OUTPUT FORMAT:
    Return ONLY a raw JSON object with this exact structure:
    {
      "hooks": {
        "Contrarian": "Contrarian hook text...",
        "The Story Start": "Story start hook text...",
        "The Data Reveal": "Data reveal hook text..."
      },
      "body": "Body text copy with double line breaks...",
      "suggestedHashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"]
    }`;

    const dataText = await callGemini(prompt);
    const parsedData = JSON.parse(dataText);
    return res.status(200).json(parsedData);
  } catch (e) {
    console.error("API Error generate-linkedin:", e);
    return res.status(500).json({ error: "Post generation failed", message: e.message });
  }
}
