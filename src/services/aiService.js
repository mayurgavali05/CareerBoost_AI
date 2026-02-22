export const generateResume = async (data) => {
    // Mock resume optimization
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
        ...data,
        summary: `Strategic ${data.fullName}'s profile optimized for target roles. ${data.summary}`,
        skills: `${data.skills}, Team Leadership, Strategic Planning`
    };
};

export const generateCoverLetter = async (data) => {
    const { role, company, description, experience } = data;
    return `Subject: Application for ${role} position at ${company}\n\nDear Hiring Manager,\n\nI am writing to express my enthusiastic interest in the ${role} position at ${company}. With my background in the field and ${experience} level of experience, I am confident that my skills in ${description} make me an ideal candidate for this role.\n\nThank you for your time and consideration.\n\nBest regards,\n${data.fullName || '[Your Name]'}`;
};

export const generateLinkedInPost = async (data) => {
    const { role, topic } = data;
    return `🚀 **Exciting times in ${role}!**\n\nI've been thinking a lot about ${topic} recently and how it's shaping the future of our industry. One key takeaway is that persistence and strategic alignment always win.\n\nWhat are your thoughts on this? Let's discuss below! 👇\n\n#CareerGrowth #${role.replace(/\s+/g, '')} #ProfessionalDevelopment #Leadership`;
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

// NEW MOCK AI FUNCTIONS
export const getAtsScore = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    // Simple mock logic based on profile completeness
    let score = 40;
    if (data.fullName) score += 5;
    if (data.summary) score += 10;
    if (data.skills) score += 15;
    if (data.experience?.length > 0) score += 10;
    if (data.education?.length > 0) score += 10;
    if (data.certifications?.length > 0) score += 10;

    // Random jitter
    score = Math.min(score, 100);
    return score + Math.floor(Math.random() * 5);
};

export const optimizeResumeContent = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
        ...data,
        summary: "[AI OPTIMIZED] " + data.summary,
        experience: data.experience.map(exp => ({
            ...exp,
            description: "[AI OPTIMIZED] " + exp.description
        }))
    };
};
