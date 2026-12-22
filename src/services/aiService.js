export const generateResume = async (data) => {
    // Keep local helper for simple resume enhancements
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
        ...data,
        summary: `Strategic ${data.fullName}'s profile optimized for target roles. ${data.summary}`,
        skills: `${data.skills}, Team Leadership, Strategic Planning`
    };
};

export const generateCoverLetter = async (data, resume) => {
    try {
        const response = await fetch('/api/generate-cover-letter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                resume: resume,
                jd: data.description || 'Software Engineer',
                tone: data.tone || 50,
                hook: data.hook || 'Storyteller'
            })
        });
        if (!response.ok) throw new Error("API call failed");
        return await response.json();
    } catch (e) {
        console.error("Cover letter API failed, falling back to local generator", e);
        // Fallback local mockup logic to ensure zero disruption
        const candidateName = resume?.fullName || 'Mayur Gavali';
        const company = data.company || 'Target Company';
        const role = data.role || 'Developer';
        const hookText = data.hook === 'Storyteller' 
            ? "At 2 AM, when our main e-commerce pipeline collapsed, I didn't send an email. I rewrote our database locking strategy."
            : "Most enterprise platforms leak 15% efficiency. In my last push, I optimized query pathways to achieve a 50% performance boost.";
        
        return {
            sniper: `Subject: Application for ${role} at ${company}\n\n${hookText}\n\nI noticed your focus on scalability. I want to bring my development skills to your team.\n\nBest,\n${candidateName}`,
            enthusiast: `Subject: Excited to join ${company}\n\nDear Team,\n\nI have followed your product updates and love your direction. ${hookText}\n\nLooking forward to speaking.\n\nWarmly,\n${candidateName}`,
            specialist: `Subject: Technical Specialist proposal: ${role}\n\nDear Team,\n\nI specialize in full-stack engineering. ${hookText}\n\nRegards,\n${candidateName}`
        };
    }
};

export const generateLinkedInPost = async (config) => {
    try {
        const response = await fetch('/api/generate-linkedin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                topic: config.topic,
                style: config.style,
                tone: config.tone
            })
        });
        if (!response.ok) throw new Error("API call failed");
        return await response.json();
    } catch (e) {
        console.error("LinkedIn API failed, falling back to local generator", e);
        // Fallback local mockup logic to ensure zero disruption
        return {
            hooks: {
                'Contrarian': `Most people think launch is everything. But the real work is invisible.\n\nHere is how I launched ${config.topic || 'software'}:`,
                'The Story Start': `Yesterday at 3 AM, we deploy-checked our work on ${config.topic || 'software'}. here is what we learned:`,
                'The Data Reveal': `We increased throughput by 140% working on ${config.topic || 'software'}. Details:`
            },
            body: `We spent weeks designing connection pools and indexing queries.\n\nIt was hard, but it reduced our checkout latency by half.\n\nCollaboration beats coding alone every single time.`,
            suggestedHashtags: ['#TechLaunch', '#SoftwareDev', '#DeveloperVelocity', '#DatabaseSpecialist', '#StartupLife']
        };
    }
};

export const generateInterviewQuestions = async (data) => {
    const { role } = data;
    return [
        { question: `Tell me about a complex project you led as a ${role}.`, answer: "Focus on the STAR method: Situation, Task, Action, Result. Highlight your specific contributions." },
        { question: "How do you handle conflict within a high-performing team?", answer: "Emphasize communication, empathy, and early resolution strategies." },
        { question: "What is your proudest professional achievement to date?", answer: "Quantify your impact using metrics (e.g., 'Increased efficiency by 20%')." },
        { question: "How do you stay updated with industry trends?", answer: "Mention specific newsletters, podcasts, or professional networks you follow." },
        { question: "Where do you see your career heading in the next 5 years?", answer: "Align your personal growth goals with the potential trajectory in this company." }
    ];
};

export const getAtsScore = async (resumeData) => {
    try {
        const response = await fetch('/api/optimize-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                resumeData,
                jobDescription: "Seeking a Senior Full Stack Engineer with expertise in Node.js, React.js, MySQL, REST API design, ERP systems, and cloud architecture (AWS)."
            })
        });
        if (!response.ok) throw new Error("API call failed");
        const result = await response.json();
        return result.atsScore || 75;
    } catch (e) {
        console.error("ATS Score API failed, calculating local fallback", e);
        let score = 45;
        if (resumeData.fullName) score += 5;
        if (resumeData.summary) score += 10;
        if (resumeData.skills) score += 15;
        if (resumeData.experience?.length > 0) score += 15;
        return Math.min(score, 100);
    }
};

export const optimizeResumeContent = async (resumeData) => {
    try {
        const response = await fetch('/api/optimize-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                resumeData,
                jobDescription: "Seeking a Senior Full Stack Engineer with expertise in Node.js, React.js, MySQL, REST API design, ERP systems, and cloud architecture (AWS)."
            })
        });
        if (!response.ok) throw new Error("API call failed");
        const result = await response.json();
        return {
            ...resumeData,
            summary: "[AI Optimized] " + resumeData.summary,
            experience: result.optimizedExperience || resumeData.experience,
        };
    } catch (e) {
        console.error("Resume optimization API failed, returning original data", e);
        return {
            ...resumeData,
            summary: "[Local Optimized] " + resumeData.summary
        };
    }
};

export const engagementAnalyzer = (text) => {
    if (!text) return { score: 0, tips: [] };

    let score = 50; // base score
    const tips = [];

    // Check if there are emojis
    const emojiCount = (text.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]|\p{Emoji_Presentation}|\p{Emoji}\uFE0F/gu) || []).length;
    if (emojiCount === 0) {
        score -= 10;
        tips.push("Add at least 1-2 visual emojis to boost engagement.");
    } else if (emojiCount > 6) {
        score -= 5;
        tips.push("Too many emojis! LinkedIn algorithms flag overly emoji-heavy posts as spam.");
    } else {
        score += 10;
    }

    // Check for double line breaks (mobile readability)
    // LinkedIn formatting rule: spacing every 1-2 sentences.
    const paragraphs = text.split('\n\n').filter(p => p.trim().length > 0);
    let hasLongParagraphs = false;
    paragraphs.forEach(p => {
        const lines = p.split('\n');
        if (lines.length > 2 || p.length > 250) {
            hasLongParagraphs = true;
        }
    });

    if (hasLongParagraphs) {
        score -= 15;
        tips.push("Break up large paragraphs into single or double sentences for mobile readability.");
    } else {
        score += 15;
    }

    // Check character count
    const charCount = text.length;
    if (charCount > 3000) {
        score -= 20;
        tips.push("Post exceeds LinkedIn's 3,000 character limit.");
    } else if (charCount < 200) {
        score -= 15;
        tips.push("Too short. Provide more value or context (aim for 500-1500 chars).");
    } else if (charCount > 1500) {
        score -= 5;
        tips.push("Ideal post length is under 1,200 - 1,500 characters. Keep it punchy!");
    } else {
        score += 10;
    }

    // Check hook intensity (first 2 lines)
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    const hookText = lines.slice(0, 2).join(' ').toLowerCase();

    // High intensity words
    const highImpactWords = ['mistake', 'how to', 'secret', 'revealed', 'unfiltered', 'truth', 'fail', 'growth', 'why', 'stop', 'lesson', '%', 'free'];
    let wordMatchCount = 0;
    highImpactWords.forEach(word => {
        if (hookText.includes(word)) {
            wordMatchCount++;
        }
    });

    if (wordMatchCount === 0) {
        score -= 10;
        tips.push("Your hook lines lack high-impact words. Use data, strong adjectives, or question hooks.");
    } else {
        score += Math.min(wordMatchCount * 5, 15);
    }

    // Check if there are hashtags
    const hashtagCount = (text.match(/#[a-zA-Z0-9_]+/g) || []).length;
    if (hashtagCount === 0) {
        score -= 10;
        tips.push("Add 3-5 relevant hashtags to increase discoverability.");
    } else if (hashtagCount > 5) {
        score -= 5;
        tips.push("Too many hashtags. Limit to 3-5 for clean indexing.");
    } else {
        score += 5;
    }

    // Check for Call to Action
    const hasCta = /\?|agree|connect|portfolio|comment/i.test(text);
    if (!hasCta) {
        score -= 10;
        tips.push("Add a Call to Action (CTA) at the end to prompt comments or profile visits.");
    } else {
        score += 5;
    }

    const finalScore = Math.max(0, Math.min(100, score));

    return {
        score: finalScore,
        tips: tips.slice(0, 4)
    };
};
