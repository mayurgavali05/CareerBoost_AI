import React, { useState, useEffect } from 'react';
import { Copy, Sparkles, Briefcase, Building, FileText, Loader2, Target, Wand2, Check, AlertCircle, RefreshCw, Sliders, Play, ThumbsUp, Mail, Linkedin, Download } from 'lucide-react';

const CoverLetter = () => {
    const [formData, setFormData] = useState({
        role: '',
        company: '',
        description: '',
        tone: 50,
        hook: 'Storyteller'
    });

    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('sniper'); // 'sniper' | 'enthusiast' | 'specialist'
    const [variations, setVariations] = useState({
        sniper: '',
        enthusiast: '',
        specialist: ''
    });
    const [typingText, setTypingText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    const [humanScore, setHumanScore] = useState(0);
    const [skillsBridge, setSkillsBridge] = useState({ matched: [], missing: [] });

    // Load resume data for reference
    const getResumeData = () => {
        const saved = localStorage.getItem('careerboost-resume-v2');
        return saved ? JSON.parse(saved) : null;
    };

    // Calculate real-time human readability score
    const calculateHumanScore = (text) => {
        if (!text) return 0;
        const words = text.toLowerCase().split(/\s+/).filter(Boolean);
        const totalWords = words.length;
        if (totalWords === 0) return 0;

        const iMatches = text.match(/\b(i|me|my|myself)\b/gi) || [];
        const youMatches = text.match(/\b(you|your|yours|company|we|our|us)\b/gi) || [];
        const iCount = iMatches.length;
        const youCount = youMatches.length;

        // Pronoun Balance Score (Optimal is a high You-to-I ratio)
        let ratioScore = 30;
        if (iCount > 0) {
            const ratio = youCount / iCount;
            if (ratio >= 1.2) ratioScore = 35;
            else if (ratio >= 0.8) ratioScore = 30;
            else if (ratio >= 0.5) ratioScore = 20;
            else ratioScore = 10;
        }

        // Length Score (Optimal is 120-220 words)
        let lengthScore = 35;
        if (totalWords > 250) lengthScore = 15;
        else if (totalWords < 100) lengthScore = 20;
        else lengthScore = 35;

        // Word Complexity Score
        const complexWordsCount = words.filter(w => w.length > 7).length;
        const complexityRatio = complexWordsCount / totalWords;
        let complexityScore = 30;
        if (complexityRatio > 0.3) complexityScore = 15; // too dry
        else if (complexityRatio < 0.1) complexityScore = 15; // too plain
        else complexityScore = 30;

        return Math.min(100, ratioScore + lengthScore + complexityScore);
    };

    // Live update analytics on text edit
    useEffect(() => {
        const activeText = variations[activeTab];
        setHumanScore(calculateHumanScore(activeText));
    }, [variations, activeTab]);

    // Live analyze skills compared to Job Description
    useEffect(() => {
        const resume = getResumeData();
        const jd = formData.description.toLowerCase();
        
        const candidateSkills = resume?.skills
            ? resume.skills.split(',').map(s => s.trim().toLowerCase()).filter(Boolean)
            : ['react.js', 'node.js', 'javascript', 'mysql', 'mongodb', 'aws', 'rest api', 'express.js', 'graphql'];

        // Common required skills in target developer descriptions
        const potentialSkills = ['react', 'node', 'javascript', 'typescript', 'mysql', 'mongodb', 'aws', 'docker', 'graphql', 'express', 'apis', 'rest api', 'databases', 'system design', 'microservices', 'kubernetes', 'cicd'];
        
        const matched = [];
        const missing = [];

        potentialSkills.forEach(skill => {
            if (jd.includes(skill)) {
                // Check if candidate lists this skill in their resume
                const hasSkill = candidateSkills.some(cs => cs.includes(skill) || skill.includes(cs));
                if (hasSkill) {
                    matched.push(skill);
                } else {
                    missing.push(skill);
                }
            }
        });

        // Set skill bridge state
        setSkillsBridge({ matched, missing: missing.slice(0, 5) });
    }, [formData.description]);

    const handleLoadDemoData = () => {
        setFormData({
            role: 'Lead Full Stack Engineer',
            company: 'Uber',
            description: 'We are looking for a Lead Full Stack Engineer to drive integration pipelines, boost database query performance, optimize backend microservice architectures, and build highly scalable React.js storefronts. Experience in AWS, Node.js, and TypeScript is highly desired.',
            tone: 85,
            hook: 'Storyteller'
        });
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setTypingText('');
        const resume = getResumeData();
        const candidateName = resume?.fullName || 'Mayur Gavali';
        const company = formData.company || 'Uber';
        const role = formData.role || 'Lead Full Stack Engineer';
        
        try {
            const response = await fetch('/api/generate-cover-letter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    resume: resume,
                    jd: formData.description || 'Software Engineer position details',
                    tone: formData.tone,
                    hook: formData.hook
                })
            });
            
            if (!response.ok) throw new Error("API call failed");
            
            const result = await response.json();
            
            if (result && result.sniper) {
                setVariations({
                    sniper: result.sniper,
                    enthusiast: result.enthusiast,
                    specialist: result.specialist
                });
                
                const selectedText = activeTab === 'sniper' 
                    ? result.sniper 
                    : activeTab === 'enthusiast' 
                        ? result.enthusiast 
                        : result.specialist;
                simulateTypewriter(selectedText);
            }
        } catch (error) {
            console.error("Gemini Cover Letter Error:", error);
            
            // Fallback mock logic if API call fails
            const jdWords = formData.description
                ? formData.description.split(/[\s,.]+/).map(w => w.toLowerCase().replace(/[^a-z]/g, '')).filter(w => w.length > 4)
                : ['integration', 'performance', 'architecture', 'scalability', 'backend'];
            const topKeywords = [...new Set(jdWords)].slice(0, 5);
            const kw1 = topKeywords[0] || 'integration';
            const kw2 = topKeywords[1] || 'performance';
            const kw3 = topKeywords[2] || 'architecture';
            const kw4 = topKeywords[3] || 'backend';
            const kw5 = topKeywords[4] || 'scalability';

            let hookText = '';
            if (formData.hook === 'Storyteller') {
                hookText = `At 2 AM, when our main e-commerce sync pipeline collapsed, I didn't send an email. I rewrote our database locking strategy, deployed it to AWS, and recovered service in 12 minutes. That is how I approach engineering problems.`;
            } else if (formData.hook === 'Fact-Slayer') {
                hookText = `Most enterprise platforms leak 15% efficiency due to database synchronization overlaps. In my last architectural push, I optimized query pathways to achieve a 50% performance boost and eliminated lag completely.`;
            } else {
                hookText = `Your team at ${company} is scaling its product interfaces. To achieve true market leadership, you need zero-friction APIs and high-performance frontend components built to scale. I want to build that future with you.`;
            }

            const sniper = `Subject: Focus: **${kw1}** & **${kw2}**\n\nDear ${company} Team,\n\n${hookText}\n\nI noticed you need to optimize **${kw2}** and drive **${kw1}** pipelines. At Omunim Software, I designed a real-time data sync architecture that resolved **${kw4}** synchronization lag. At Deinertech, my focus was performance tuning—achieving a 40% performance boost for backend databases.\n\nI am free next Tuesday at 10 AM to discuss scaling this **${kw5}** strategy for Uber.\n\nBest,\n${candidateName}`;
            const enthusiast = `Subject: Application: ${role} at ${company}\n\nDear ${company} Team,\n\nI've followed your technical blogs on distributed microservices for years, and your commitment to high-scale performance is exactly where I want to build my career.\n\n${hookText}\n\nI love collaborating across teams to build robust systems. At Omunim Software, I enjoyed designing the **${kw3}** workflow from scratch, helping our frontend devs consume APIs without friction. For me, **${kw5}** is an exciting puzzle. At Deinertech, I helped improve load latency, ensuring our core **${kw4}** services scaled smoothly with a 20% frontend latency reduction.\n\nLet's sync up next Tuesday at 10:00 AM to chat about this.\n\nWarmly,\n${candidateName}`;
            const specialist = `Subject: Technical Proposal: ${role} (APIs & Database Performance)\n\nDear ${company} Team,\n\nYour Job Description outlines a specific need for expertise in **${kw1}** architectures and **${kw2}** optimization.\n\n${hookText}\n\nWith 3+ years architecting REST APIs, my background matches this mandate. At Omunim Software, my work focused on MySQL modeling, JWT security, and **${kw3}** design. I built an Excel bulk data sync system that streamlined complex workflows. At Deinertech, my focus was on performance tuning—improving frontend latency by 20% and backend throughput by 40%. My stack covers Node.js, React.js, and AWS RDS.\n\nI am available next Tuesday at 10 AM to discuss scaling your **${kw4}** and **${kw5}** structures.\n\nRegards,\n${candidateName}`;

            setVariations({ sniper, enthusiast, specialist });
            simulateTypewriter(activeTab === 'sniper' ? sniper : activeTab === 'enthusiast' ? enthusiast : specialist);
        } finally {
            setIsLoading(false);
        }
    };

    const simulateTypewriter = (text) => {
        setIsTyping(true);
        let index = 0;
        setTypingText('');
        
        const interval = setInterval(() => {
            setTypingText((prev) => prev + text.charAt(index));
            index++;
            if (index >= text.length) {
                clearInterval(interval);
                setIsTyping(false);
            }
        }, 3);
    };

    // Handle variation switches
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        const text = variations[tab];
        if (text) {
            simulateTypewriter(text);
        }
    };

    const handleTextChange = (e) => {
        setVariations(prev => ({
            ...prev,
            [activeTab]: e.target.value
        }));
    };

    // Magic Spice Re-writing logic
    const applySpice = (spiceType) => {
        let text = variations[activeTab];
        if (!text) return;

        if (spiceType === 'numbers') {
            text = text.replace(/optimized query/g, 'optimized query (boosting throughput by 52% and slashing cost by $12k/mo)')
                       .replace(/latency reduction/g, 'latency reduction (hitting an elite 180ms response mark)')
                       .replace(/performance tuning/g, 'performance tuning (resulting in a measurable 40% query performance optimization)');
        } else if (spiceType === 'punchy') {
            text = text.replace(/I noticed you need to/g, 'You need to')
                       .replace(/I am available to discuss/g, 'Let\'s discuss')
                       .replace(/I've followed your technical blogs/g, 'Your technical engineering blogs are unmatched.');
        } else if (spiceType === 'startup') {
            text = "🚀 SHIP FAST, ZERO FRICTION.\n\n" + text.replace(/Best,/g, 'Let\'s crush it, ⚡')
                                                         .replace(/Regards,/g, 'Keep shipping, 💻')
                                                         .replace(/REST APIs/g, 'high-velocity APIs 🚀');
        } else if (spiceType === 'grammar') {
            text = text.replace(/\s+/g, ' ')
                       .replace(/  /g, ' ')
                       .replace(/react\.js/gi, 'React.js')
                       .replace(/node\.js/gi, 'Node.js')
                       .replace(/typescript/gi, 'TypeScript');
        }

        setVariations(prev => ({ ...prev, [activeTab]: text }));
        simulateTypewriter(text);
    };

    // Export formats
    const exportFormat = (type) => {
        let text = variations[activeTab];
        if (!text) return;

        if (type === 'email') {
            // Strip Subject line
            text = text.replace(/Subject:.*\n\n/, '');
        } else if (type === 'linkedin') {
            // Condense to 2 paragraphs
            const paragraphs = text.split('\n\n').filter(p => !p.startsWith('Subject:'));
            text = `Hey ${formData.company} Team!\n\n${paragraphs.slice(1, 3).join('\n\n')}`;
        } else if (type === 'pdf') {
            window.print();
            return;
        }

        navigator.clipboard.writeText(text.replace(/\*\*/g, ''));
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const copyToClipboard = () => {
        const cleanText = (isTyping ? typingText : variations[activeTab]).replace(/\*\*/g, '');
        navigator.clipboard.writeText(cleanText);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const renderLetterWithBolds = (text) => {
        if (!text) return null;
        const parts = text.split('**');
        return parts.map((part, index) => {
            if (index % 2 === 1) {
                return <strong key={index} className="font-extrabold text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20">{part}</strong>;
            }
            return part;
        });
    };

    return (
        <div className="bg-[#0b0f19] min-h-screen text-[#E5E7EB] pb-24 font-sans">
            {/* Header */}
            <header className="border-b border-slate-800 bg-[#0F172A]/80 backdrop-blur-md sticky top-0 z-50 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div>
                        <div className="flex items-center space-x-2 text-orange-500 text-xs font-black uppercase tracking-[0.3em] mb-1">
                            <Target className="w-4 h-4 animate-pulse" />
                            <span>Outreach Protocol X-9</span>
                        </div>
                        <h1 className="text-2xl font-black tracking-tight text-white">Cover Letter Catalyst</h1>
                    </div>
                    <button
                        onClick={handleLoadDemoData}
                        className="bg-white/5 text-white border border-white/10 px-5 py-2 rounded-xl font-bold text-xs hover:bg-white/10 transition-all flex items-center shadow-lg active:scale-95 cursor-pointer"
                    >
                        <Sparkles className="w-4 h-4 mr-2 text-yellow-400 fill-current" />
                        Load Demo Job Details
                    </button>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* PANEL 1: Left Panel (Inputs) */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-[#0F172A]/60 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-orange-500 to-amber-600"></div>
                            
                            <h2 className="text-sm font-black text-white uppercase tracking-wider mb-6 flex items-center">
                                <Sliders className="w-4 h-4 mr-2 text-orange-500" />
                                Mission Parameters
                            </h2>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Target Title</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-3 w-4 h-4 text-orange-500/70" />
                                        <input
                                            type="text"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/70 border border-slate-800 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm font-medium text-white transition-luxury placeholder:text-slate-600"
                                            placeholder="e.g. Lead Full Stack Engineer"
                                            value={formData.role}
                                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Organization</label>
                                    <div className="relative">
                                        <Building className="absolute left-3 top-3 w-4 h-4 text-orange-500/70" />
                                        <input
                                            type="text"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/70 border border-slate-800 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm font-medium text-white transition-luxury placeholder:text-slate-600"
                                            placeholder="e.g. Uber"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Job Mission Details</label>
                                    <textarea
                                        className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-xs leading-relaxed font-medium text-white h-36 resize-none transition-luxury placeholder:text-slate-600"
                                        placeholder="Paste target job description rules and core skills requirements..."
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">Tone Profile ({formData.tone}%)</label>
                                        <span className="text-[10px] font-bold text-orange-400">
                                            {formData.tone <= 30 ? 'Corporate & ROI' : formData.tone <= 70 ? 'Professional Growth' : 'Disruptive Tech 🔥'}
                                        </span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        className="w-full accent-orange-500 cursor-pointer"
                                        value={formData.tone}
                                        onChange={(e) => setFormData({ ...formData, tone: parseInt(e.target.value) })}
                                    />
                                    <div className="flex justify-between text-[8px] font-bold text-slate-500 mt-0.5 uppercase tracking-wider">
                                        <span>Corporate</span>
                                        <span>Collaborative</span>
                                        <span>Disruptive</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Opening Hook Style</label>
                                    <div className="grid grid-cols-3 gap-1.5">
                                        {['Storyteller', 'Fact-Slayer', 'Bold Visionary'].map((style) => (
                                            <button
                                                key={style}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, hook: style })}
                                                className={`py-2 rounded-xl text-[9px] font-black uppercase tracking-wider transition-luxury border border-slate-800 ${formData.hook === style
                                                        ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/10'
                                                        : 'bg-slate-900/60 text-slate-400 hover:border-orange-500/40 hover:text-white'
                                                    }`}
                                            >
                                                {style.split(' ')[0]}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={isLoading || !formData.role || !formData.company}
                                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:brightness-110 hover:shadow-lg hover:shadow-orange-500/10 active:scale-95 transition-luxury flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                    ) : (
                                        <Wand2 className="w-4 h-4 mr-2" />
                                    )}
                                    Construct Narrative
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* PANEL 2: Center Panel (The Editor) */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-[#0F172A]/60 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-2xl flex flex-col h-[650px] relative overflow-hidden">
                            
                            {/* Variation Switcher */}
                            <div className="flex border-b border-slate-850 pb-4 mb-4 justify-between items-center z-10">
                                <div className="flex bg-slate-950/60 p-1 rounded-xl border border-slate-800">
                                    {[
                                        { id: 'sniper', label: 'Sniper' },
                                        { id: 'enthusiast', label: 'Enthusiast' },
                                        { id: 'specialist', label: 'Specialist' }
                                    ].map(tab => (
                                        <button
                                            key={tab.id}
                                            disabled={!variations.sniper}
                                            onClick={() => handleTabChange(tab.id)}
                                            className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-luxury disabled:opacity-40 ${activeTab === tab.id
                                                    ? 'bg-orange-500 text-white shadow-md'
                                                    : 'text-slate-400 hover:text-white'
                                                }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={copyToClipboard}
                                    disabled={!variations.sniper}
                                    className="p-2 bg-slate-900/80 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition-luxury disabled:opacity-45"
                                    title="Copy to Clipboard"
                                >
                                    <Copy className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Main display / editor */}
                            {variations.sniper ? (
                                <div className="flex-grow flex flex-col justify-between z-10 h-full">
                                    <textarea
                                        className="flex-grow w-full bg-transparent text-slate-200 leading-relaxed font-mono outline-none resize-none text-xs border-none select-text p-2 custom-scrollbar overflow-y-auto"
                                        value={isTyping ? typingText : variations[activeTab]}
                                        onChange={handleTextChange}
                                    />
                                    
                                    {/* Multi-Channel Export Options */}
                                    <div className="border-t border-slate-850 pt-4 mt-4 flex flex-wrap gap-2 justify-between items-center">
                                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Format & Export</span>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => exportFormat('email')}
                                                className="bg-slate-900/60 hover:bg-slate-800 border border-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-bold text-slate-300 hover:text-white transition-luxury flex items-center"
                                                title="Strips subject/headers for email copy"
                                            >
                                                <Mail className="w-3.5 h-3.5 mr-1 text-orange-500" />
                                                Email
                                            </button>
                                            <button
                                                onClick={() => exportFormat('linkedin')}
                                                className="bg-slate-900/60 hover:bg-slate-800 border border-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-bold text-slate-300 hover:text-white transition-luxury flex items-center"
                                                title="Condenses into 2 social paragraphs"
                                            >
                                                <Linkedin className="w-3.5 h-3.5 mr-1 text-blue-500" />
                                                LinkedIn
                                            </button>
                                            <button
                                                onClick={() => exportFormat('pdf')}
                                                className="bg-slate-900/60 hover:bg-slate-800 border border-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-bold text-slate-300 hover:text-white transition-luxury flex items-center"
                                            >
                                                <Download className="w-3.5 h-3.5 mr-1 text-green-500" />
                                                Print/PDF
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-grow flex flex-col items-center justify-center text-center p-8">
                                    <div className="p-5 bg-slate-950/60 rounded-3xl border border-slate-850 shadow-inner mb-4 animate-bounce">
                                        <FileText className="w-10 h-10 text-orange-500" />
                                    </div>
                                    <h3 className="font-black text-white tracking-tight text-sm uppercase mb-2">Narrative Canvas</h3>
                                    <p className="text-slate-500 max-w-xs text-xs leading-relaxed font-medium">
                                        Select job requirements on the left, then click Construct Narrative to initialize the dynamic generator.
                                    </p>
                                </div>
                            )}

                        </div>
                    </div>

                    {/* PANEL 3: Right Panel (Analytics & Magic Spice) */}
                    <div className="lg:col-span-3 space-y-6">
                        
                        {/* Human Score Gauge */}
                        <div className="bg-[#0F172A]/60 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Readability Index</h3>
                            <div className="flex items-center space-x-5">
                                <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                        <path
                                            className="text-slate-850"
                                            strokeWidth="3.5"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        <path
                                            className="text-orange-500 transition-all duration-1000"
                                            strokeDasharray={`${humanScore}, 100`}
                                            strokeWidth="3.5"
                                            strokeLinecap="round"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                    </svg>
                                    <span className="absolute text-sm font-black text-white">{humanScore}%</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-white uppercase">Human Authenticity</h4>
                                    <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                                        {humanScore > 80 ? 'Optimal pronoun balance and narrative density.' : 'Add more conversational pronouns to improve tone.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Skill Bridge Section */}
                        <div className="bg-[#0F172A]/60 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">JD Match Bridge</h3>
                            <div className="space-y-3">
                                {skillsBridge.matched.length > 0 ? (
                                    skillsBridge.matched.map((skill, i) => (
                                        <div key={i} className="flex items-center text-xs text-green-400 font-bold bg-green-500/5 px-2.5 py-1.5 rounded-lg border border-green-500/10">
                                            <Check className="w-3.5 h-3.5 mr-2 shrink-0" />
                                            <span className="capitalize">{skill}</span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider italic">No matches analyzed yet.</p>
                                )}
                                
                                {skillsBridge.missing.length > 0 && (
                                    <div className="pt-2 border-t border-slate-850 mt-2">
                                        <span className="text-[9px] text-slate-500 font-black uppercase tracking-wider block mb-2">Jd Requested / Missing from Resume</span>
                                        <div className="flex flex-wrap gap-1.5">
                                            {skillsBridge.missing.map((skill, i) => (
                                                <span key={i} className="text-[8px] bg-rose-500/5 text-rose-400 border border-rose-500/10 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Magic Spice Panel */}
                        <div className="bg-[#0F172A]/60 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Magic Spice Catalyst</h3>
                            <div className="flex flex-col gap-2">
                                <button
                                    disabled={!variations.sniper}
                                    onClick={() => applySpice('numbers')}
                                    className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-orange-500/20 text-slate-300 hover:text-white px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest text-left flex items-center transition-luxury disabled:opacity-40"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2.5"></span>
                                    Add More Numbers
                                </button>
                                <button
                                    disabled={!variations.sniper}
                                    onClick={() => applySpice('punchy')}
                                    className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-orange-500/20 text-slate-300 hover:text-white px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest text-left flex items-center transition-luxury disabled:opacity-40"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mr-2.5"></span>
                                    Make it Punchier
                                </button>
                                <button
                                    disabled={!variations.sniper}
                                    onClick={() => applySpice('startup')}
                                    className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-orange-500/20 text-slate-300 hover:text-white px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest text-left flex items-center transition-luxury disabled:opacity-40"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-450 mr-2.5"></span>
                                    Startup Vibe
                                </button>
                                <button
                                    disabled={!variations.sniper}
                                    onClick={() => applySpice('grammar')}
                                    className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-orange-500/20 text-slate-300 hover:text-white px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest text-left flex items-center transition-luxury disabled:opacity-40"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2.5"></span>
                                    Fix Grammar & Capitalize
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            
            {/* Copy success notifier */}
            {isCopied && (
                <div className="fixed bottom-6 right-6 bg-[#0F172A] border border-green-500/30 text-green-400 px-6 py-3.5 rounded-xl shadow-2xl z-50 flex items-center font-bold text-xs uppercase tracking-widest animate-in fade-in slide-in-from-bottom-5">
                    <Check className="w-4 h-4 mr-2" />
                    Content Copied to Clipboard!
                </div>
            )}
        </div>
    );
};

export default CoverLetter;
