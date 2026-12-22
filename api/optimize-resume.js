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
    const { resumeData, jobDescription } = req.body;
    if (!resumeData || !jobDescription) {
      return res.status(400).json({ error: 'Missing resumeData or jobDescription' });
    }

    const prompt = `Act as an Elite Tech Recruiter and ATS Optimization Expert.
    
    CONTEXT:
    User Resume: ${JSON.stringify(resumeData)}
    Target Job Description: ${jobDescription}

    TASK:
    1. ANALYZE: Identify the top 5 missing technical keywords from the Job Description that are NOT in the resume.
    2. OPTIMIZE: Rewrite the "experience" bullet points using the 'Action Verb + Task + Result' formula. Ensure each bullet contains at least one metric or measurable outcome.
    3. SCORE: Calculate an ATS Match Score (0-100) based on keyword density and role alignment.
    4. SUGGEST: Provide 3 high-level tips to improve the resume for this specific role.

    OUTPUT FORMAT:
    Return ONLY a raw JSON object with this exact structure:
    {
      "optimizedExperience": [ { "company": "Company Name", "role": "Job Title", "desc": ["new bullet 1", "new bullet 2"] } ],
      "missingKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
      "atsScore": 85,
      "improvementTips": ["tip1", "tip2", "tip3"]
    }`;

    const dataText = await callGemini(prompt);
    const parsedData = JSON.parse(dataText);
    return res.status(200).json(parsedData);
  } catch (e) {
    console.error("API Error optimize-resume:", e);
    return res.status(500).json({ error: "Optimization failed", message: e.message });
  }
}
