import React, { useState, useEffect, useRef } from 'react';
import { 
  generateLinkedInPost, 
  engagementAnalyzer 
} from '../../services/aiService';
import { 
  Copy, 
  Sparkles, 
  Linkedin, 
  User, 
  MessageSquare, 
  Loader2, 
  Globe, 
  TrendingUp, 
  Zap, 
  Check, 
  AlertCircle,
  Smile,
  ThumbsUp,
  Share2,
  Send,
  RefreshCw,
  Plus,
  BookOpen,
  Info,
  Target
} from 'lucide-react';

const LinkedInGenerator = () => {
  // Config state
  const [topic, setTopic] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('The Achievement');
  const [tone, setTone] = useState(60); // 0 (Professional) to 100 (Relatable/Human)
  const [selectedHookTemplate, setSelectedHookTemplate] = useState('Contrarian');
  
  // Generation & editing state
  const [generatedPostData, setGeneratedPostData] = useState(null);
  const [editablePostText, setEditablePostText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  
  // App state
  const [isCopied, setIsCopied] = useState(false);
  const [copiedHashtagIndex, setCopiedHashtagIndex] = useState(null);
  const [profile, setProfile] = useState({
    name: 'Mayur Gavali',
    headline: 'Senior Full-Stack Engineer | React 19 & Tailwind CSS 4 Specialist'
  });

  const textareaRef = useRef(null);

  // Load user profile details from resume local storage
  useEffect(() => {
    const saved = localStorage.getItem('careerboost-resume-v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const name = parsed.fullName || 'Mayur Gavali';
        
        let headline = 'Senior Full-Stack Engineer | React 19 & Tailwind CSS 4 Specialist';
        if (parsed.experience && parsed.experience.length > 0) {
          const latestExp = parsed.experience[0];
          headline = latestExp.position 
            ? `${latestExp.position} at ${latestExp.company || 'Enterprise Solutions'}`
            : headline;
        } else if (parsed.summary) {
          // Truncate narrative summary for headline
          headline = parsed.summary.length > 70 
            ? parsed.summary.substring(0, 67) + '...' 
            : parsed.summary;
        }
        
        setProfile({ name, headline });
      } catch (e) {
        console.error("Error parsing resume storage for LinkedIn preview:", e);
      }
    }
  }, []);

  // Pre-fill placeholder sample text on mount
  useEffect(() => {
    const placeholderText = `🚀 Ready to scale your LinkedIn presence?

Configure your post topic on the left panel, customize your style, and click 'Initialize Synthesis' to generate high-engagement content.

This live preview simulates the exact visual structure of a mobile/desktop LinkedIn feed post. 

Try editing this draft directly to watch the optimization metrics adapt in real-time! 👇`;
    
    setEditablePostText(placeholderText);
  }, []);

  // Trigger generator service
  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setIsExpanded(true);
    
    try {
      const config = {
        topic,
        style: selectedStyle,
        tone
      };
      
      const response = await generateLinkedInPost(config);
      setGeneratedPostData(response);
      
      // Select the starting hook based on current hook template preference
      const startingHook = response.hooks[selectedHookTemplate] || response.hooks['Contrarian'];
      const combinedText = `${startingHook}\n\n${response.body}`;
      
      // Auto-inject formatting (spacing and emoji checks)
      const formattedText = formatWithMobileWhitespace(combinedText);

      // Play typewriter simulation
      simulateTypewriter(formattedText);
    } catch (error) {
      console.error("LinkedIn Generator Error:", error);
      setIsGenerating(false);
    }
  };

  // Simulate premium typewriter animation
  const simulateTypewriter = (text) => {
    let index = 0;
    setEditablePostText('');
    
    const interval = setInterval(() => {
      if (index < text.length) {
        // Read 3-character chunks for smooth, fast typing that supports newlines
        setEditablePostText(text.substring(0, index + 3));
        index += 3;
      } else {
        clearInterval(interval);
        setEditablePostText(text); // Force sync final text
        setIsGenerating(false);
      }
    }, 15);
  };

  // Formatting Engine: Adds double line breaks every 1-2 sentences for mobile readability
  const formatWithMobileWhitespace = (text) => {
    if (!text) return "";
    
    // Split text into paragraphs based on existing double line breaks first
    const paragraphs = text.split(/\n\n+/);
    
    const reformattedParagraphs = paragraphs.map(para => {
      const trimmedPara = para.trim();
      if (!trimmedPara) return "";
      
      // Split paragraph into sentences (dot, question, or exclamation followed by space/end)
      const sentences = trimmedPara.match(/[^.!?]+[.!?]+(\s|$)/g) || [trimmedPara];
      
      const sentenceGroups = [];
      for (let i = 0; i < sentences.length; i += 2) {
        const group = sentences.slice(i, i + 2).map(s => s.trim()).join(' ');
        if (group) {
          sentenceGroups.push(group);
        }
      }
      return sentenceGroups.join('\n\n');
    });
    
    return reformattedParagraphs.filter(Boolean).join('\n\n');
  };

  // Trigger whitespace spacing optimizer manually
  const optimizeSpacingManually = () => {
    const formatted = formatWithMobileWhitespace(editablePostText);
    simulateTypewriter(formatted);
  };

  // Swapping the hook dynamically when selected hook template changes
  const handleHookChange = (newHookKey) => {
    setSelectedHookTemplate(newHookKey);
    if (!generatedPostData) return;

    const chosenHook = generatedPostData.hooks[newHookKey];
    if (!chosenHook) return;

    // Replace the first part of the post (up to double line breaks) with the new hook
    const paragraphs = editablePostText.split('\n\n');
    const combinedText = `${chosenHook}\n\n${generatedPostData.body}`;
    const formattedText = formatWithMobileWhitespace(combinedText);
    
    simulateTypewriter(formattedText);
  };

  // Append Call To Action text
  const injectCta = (ctaText) => {
    if (isGenerating) return;
    
    // Clean up trailing whitespaces, ensure it starts on a new double line break
    const trimmed = editablePostText.trim();
    const updated = `${trimmed}\n\n${ctaText}`;
    setEditablePostText(updated);
    
    // Scroll editor to bottom
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
      }
    }, 50);
  };

  // Add a suggested hashtag
  const injectHashtag = (hashtag) => {
    if (isGenerating) return;
    const trimmed = editablePostText.trim();
    // Check if hashtag already exists
    if (trimmed.includes(hashtag)) return;
    
    const updated = trimmed.endsWith('#') 
      ? `${trimmed.slice(0, -1)} ${hashtag}`
      : `${trimmed}\n\n${hashtag}`;
    
    setEditablePostText(updated);
  };

  // Copy full post draft to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(editablePostText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Copy individual hashtag
  const copyHashtag = (hashtag, index) => {
    navigator.clipboard.writeText(hashtag);
    setCopiedHashtagIndex(index);
    setTimeout(() => setCopiedHashtagIndex(null), 1500);
  };

  // Run Real-Time Engagement Analysis
  const analysis = engagementAnalyzer(editablePostText);
  
  // Gauge color based on score
  const getScoreColorClass = (score) => {
    if (score < 40) return 'stroke-rose-500 text-rose-400';
    if (score < 70) return 'stroke-amber-500 text-amber-400';
    return 'stroke-emerald-500 text-emerald-400';
  };
  
  const getScoreBgClass = (score) => {
    if (score < 40) return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    if (score < 70) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  };

  // SVG Gauge Math
  const radius = 55;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (analysis.score / 100) * circumference;

  // Character Limit Helpers (Max 3000, Ideal 1200)
  const charLength = editablePostText.length;
  const charPercent = Math.min((charLength / 3000) * 100, 100);
  const isOverLimit = charLength > 3000;
  const isIdealLength = charLength >= 500 && charLength <= 1500;

  // Visual Post Styles styling helpers
  const postStyles = [
    { name: 'The Achievement', emoji: '🚀', desc: 'Celebrating a win' },
    { name: 'The Hard Lesson', emoji: '💡', desc: 'Vulnerable storytelling' },
    { name: 'The Hot Take', emoji: '🎤', desc: 'Industry opinion' },
    { name: 'The Value Drop', emoji: '📚', desc: 'Educational/Tips' }
  ];

  return (
    <div className="bg-[#0b0f19] min-h-screen text-slate-100 font-sans antialiased">
      {/* Header Container */}
      <div className="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-[#0A66C2] text-xs font-bold uppercase tracking-[0.2em] mb-2">
              <Linkedin className="w-4 h-4 fill-[#0A66C2]/20 animate-pulse" />
              <span>Organic Reach Architect</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              LinkedIn <span className="text-[#0A66C2]">Post Studio</span>
            </h1>
            <p className="text-slate-400 mt-1 max-w-xl text-sm font-medium">
              Structure high-impact hooks, eliminate massive blocks of text, and optimize readability in real-time.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={optimizeSpacingManually}
              disabled={isGenerating || !editablePostText}
              className="flex items-center space-x-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/60 rounded-xl text-xs font-bold transition-all hover:scale-[1.02] cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
              title="Apply spacing rules to paragraphs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Format Whitespace</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT PANEL: Configuration */}
          <div className="xl:col-span-4 bg-slate-900/30 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0A66C2]/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800/80 pb-3">
                <Sparkles className="w-5 h-5 text-amber-400 animate-spin-slow" />
                <span>Configuration Engine</span>
              </h2>

              {/* 1. Topic Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    What is the post about?
                  </label>
                  <span className="text-[10px] text-slate-500 font-medium">Topic or narrative outline</span>
                </div>
                <textarea
                  className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800/80 focus:border-[#0A66C2] focus:ring-2 focus:ring-[#0A66C2]/20 rounded-2xl outline-none transition-all h-28 resize-none text-sm leading-relaxed text-slate-200 placeholder-slate-650"
                  placeholder="e.g. 'Just launched our new portfolio engine' or 'Why writing clean code is better than premature optimizations'..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>

              {/* 2. Post Style Selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                  Post Narrative Style
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {postStyles.map((style) => {
                    const isSelected = selectedStyle === style.name;
                    return (
                      <button
                        key={style.name}
                        onClick={() => setSelectedStyle(style.name)}
                        className={`p-3 rounded-2xl border text-left transition-all hover:scale-[1.02] cursor-pointer flex flex-col justify-between h-20 ${
                          isSelected 
                            ? 'bg-[#0A66C2]/15 border-[#0A66C2] shadow-[0_0_15px_rgba(10,102,194,0.15)] text-white' 
                            : 'bg-slate-950/40 border-slate-850 hover:bg-slate-900/60 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span className="text-xl">{style.emoji}</span>
                        <div>
                          <div className="text-xs font-bold leading-tight">{style.name}</div>
                          <div className="text-[9px] opacity-75 font-medium mt-0.5">{style.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Tone Slider */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-slate-400">Tone Profile</span>
                  <span className="font-semibold text-slate-300">
                    {tone <= 30 ? 'Sharp / Corporate' : tone <= 70 ? 'Balanced Storyteller' : 'Vulnerable & Relatable'}
                  </span>
                </div>
                
                <div className="bg-slate-950/60 p-4 border border-slate-850 rounded-2xl space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={tone}
                    onChange={(e) => setTone(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0A66C2] focus:outline-none"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-semibold px-0.5">
                    <span>PROFESSIONAL</span>
                    <span>RELATABLE / HUMAN</span>
                  </div>
                </div>
              </div>

              {/* 4. Hook Library Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                  Hook Library (Visual Hooks)
                </label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-slate-950/60 border border-slate-850 focus:border-[#0A66C2] focus:ring-2 focus:ring-[#0A66C2]/20 rounded-2xl outline-none transition-all text-sm text-slate-200 font-medium appearance-none cursor-pointer"
                    value={selectedHookTemplate}
                    onChange={(e) => handleHookChange(e.target.value)}
                  >
                    <option value="Contrarian">Contrarian Hook (Stop doing X)</option>
                    <option value="The Story Start">The Story Start (Vulnerable context)</option>
                    <option value="The Data Reveal">The Data Reveal (Metrics first)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="w-full mt-8 bg-[#0A66C2] hover:bg-[#0077B5] text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-[#0A66C2]/20 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center space-x-2 group disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Synthesizing Post...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  <span>Initialize Synthesis</span>
                </>
              )}
            </button>
          </div>

          {/* CENTER PANEL: Live LinkedIn Mockup */}
          <div className="xl:col-span-5 flex flex-col space-y-6">
            
            {/* Character Counter Progress Bar */}
            <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-4 flex flex-col space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-bold uppercase tracking-wider">Character Density</span>
                <span className={`font-mono font-bold ${isOverLimit ? 'text-rose-400' : isIdealLength ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {charLength.toLocaleString()} / 3,000 chars 
                  <span className="text-[10px] text-slate-500 ml-1">
                    (Ideal: 500-1500)
                  </span>
                </span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className={`h-full transition-all duration-300 ${
                    isOverLimit 
                      ? 'bg-rose-500' 
                      : isIdealLength 
                        ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                        : 'bg-[#0A66C2]'
                  }`}
                  style={{ width: `${charPercent}%` }}
                ></div>
              </div>
            </div>

            {/* LinkedIn Container */}
            <div className="bg-white text-slate-800 rounded-3xl border border-slate-200/80 shadow-2xl flex flex-col flex-grow overflow-hidden min-h-[500px]">
              
              {/* Simulator Header */}
              <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center justify-between text-slate-400">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <span className="text-[10px] font-black text-slate-455 uppercase tracking-widest ml-2">LinkedIn Feed Simulator</span>
                </div>
                {isGenerating && (
                  <div className="flex items-center space-x-1.5 text-xs text-[#0A66C2] font-semibold">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Typing Draft...</span>
                  </div>
                )}
              </div>

              {/* Mockup Author Block */}
              <div className="p-5 pb-3 flex items-start space-x-3">
                {/* Profile Pic Initials */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0A66C2] to-sky-400 flex items-center justify-center text-white text-base font-bold shadow-md shadow-[#0A66C2]/10 flex-shrink-0">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </div>
                
                <div className="flex-grow min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900 hover:text-[#0A66C2] hover:underline cursor-pointer transition-colors truncate">
                      {profile.name}
                    </h3>
                    <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded font-bold">1st</span>
                  </div>
                  
                  <p className="text-[11px] text-slate-500 font-medium truncate max-w-[95%]" title={profile.headline}>
                    {profile.headline}
                  </p>
                  
                  <div className="flex items-center space-x-1 text-[10px] text-slate-400 font-semibold mt-0.5">
                    <span>1m ago</span>
                    <span>•</span>
                    <Globe className="w-3 h-3 text-slate-400" />
                  </div>
                </div>
              </div>

              {/* Mockup Post Text Area */}
              <div className="px-5 py-2 flex-grow flex flex-col justify-between">
                <div className="relative flex-grow flex flex-col">
                  {/* Truncated Mode */}
                  {!isExpanded && editablePostText.length > 180 ? (
                    <div className="text-slate-805 text-[13.5px] leading-[1.6] whitespace-pre-wrap font-sans break-words pr-2">
                      {editablePostText.substring(0, 185)}
                      <button 
                        onClick={() => setIsExpanded(true)}
                        className="text-[#0A66C2] font-bold hover:underline ml-1.5 focus:outline-none text-[13px] cursor-pointer"
                      >
                        ... see more
                      </button>
                    </div>
                  ) : (
                    // Full Editable Textarea Mode
                    <div className="w-full flex-grow flex flex-col">
                      <textarea
                        ref={textareaRef}
                        disabled={isGenerating}
                        className="w-full flex-grow bg-transparent border-0 outline-none p-0 m-0 resize-none text-[13.5px] text-slate-800 leading-[1.6] font-sans placeholder-slate-400 focus:ring-0 focus:outline-none select-text min-h-[220px]"
                        value={editablePostText}
                        onChange={(e) => setEditablePostText(e.target.value)}
                        placeholder="Write or edit your draft here..."
                      />
                      
                      {isGenerating && (
                        <span className="absolute bottom-2 right-2 animate-ping inline-flex h-2 w-2 rounded-full bg-[#0A66C2] opacity-75"></span>
                      )}
                    </div>
                  )}
                </div>

                {/* Simulated Attachments / Social metrics placeholder */}
                <div className="border-t border-slate-100 pt-3 mt-4">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium px-1 pb-2">
                    <div className="flex items-center space-x-1">
                      <span className="bg-[#0A66C2] p-0.5 rounded-full text-white text-[8px]">👍</span>
                      <span className="bg-red-400 p-0.5 rounded-full text-white text-[8px]">❤️</span>
                      <span className="hover:underline cursor-pointer ml-1">You and 42 others</span>
                    </div>
                    <div className="hover:underline cursor-pointer">
                      12 comments • 3 shares
                    </div>
                  </div>

                  {/* Simulated Action buttons */}
                  <div className="border-t border-slate-100 flex items-center justify-around py-1.5 text-slate-600 font-bold text-xs">
                    <button className="flex items-center space-x-2 py-2 px-2.5 rounded-lg hover:bg-slate-100 transition-colors w-full justify-center cursor-pointer">
                      <ThumbsUp className="w-4 h-4 text-slate-500" />
                      <span className="hidden sm:inline">Like</span>
                    </button>
                    <button className="flex items-center space-x-2 py-2 px-2.5 rounded-lg hover:bg-slate-100 transition-colors w-full justify-center cursor-pointer">
                      <MessageSquare className="w-4 h-4 text-slate-500" />
                      <span className="hidden sm:inline">Comment</span>
                    </button>
                    <button className="flex items-center space-x-2 py-2 px-2.5 rounded-lg hover:bg-slate-100 transition-colors w-full justify-center cursor-pointer">
                      <Share2 className="w-4 h-4 text-slate-500" />
                      <span className="hidden sm:inline">Repost</span>
                    </button>
                    <button className="flex items-center space-x-2 py-2 px-2.5 rounded-lg hover:bg-slate-100 transition-colors w-full justify-center cursor-pointer">
                      <Send className="w-4 h-4 text-slate-500" />
                      <span className="hidden sm:inline">Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SUPER BUTTON: Clipboard Copy & Success Toast */}
            <div className="relative">
              <button
                onClick={copyToClipboard}
                disabled={isGenerating || !editablePostText}
                className="w-full bg-[#0A66C2] hover:bg-[#0077B5] text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all cursor-pointer shadow-xl shadow-[#0A66C2]/20 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center space-x-3.5 disabled:opacity-50 disabled:pointer-events-none"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Draft & Deploy</span>
              </button>

              {/* Toast message inside panel */}
              {isCopied && (
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-slate-800 text-emerald-400 px-4 py-2.5 rounded-full text-xs font-bold flex items-center space-x-2 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-300 z-50">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Post copied to clipboard!</span>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT PANEL: Optimization Tools */}
          <div className="xl:col-span-3 bg-slate-900/30 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800/80 pb-3">
                <Target className="w-5 h-5 text-emerald-400 animate-pulse" />
                <span>Post Optimization</span>
              </h2>

              {/* 1. Viral Score Gauge */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block text-center">
                  Engagement score
                </label>
                
                <div className="flex flex-col items-center justify-center p-4 bg-slate-950/40 border border-slate-850 rounded-2xl relative">
                  
                  {/* Circular Score representation */}
                  <div className="relative flex items-center justify-center w-28 h-28">
                    <svg className="transform -rotate-90" width={110} height={110}>
                      {/* Grey Track */}
                      <circle
                        stroke="#1e293b"
                        fill="transparent"
                        strokeWidth={strokeWidth}
                        r={normalizedRadius}
                        cx={55}
                        cy={55}
                      />
                      {/* Score color ring */}
                      <circle
                        className={`${getScoreColorClass(analysis.score)} transition-all duration-500`}
                        fill="transparent"
                        strokeWidth={strokeWidth}
                        strokeDasharray={`${circumference} ${circumference}`}
                        style={{ strokeDashoffset }}
                        strokeLinecap="round"
                        r={normalizedRadius}
                        cx={55}
                        cy={55}
                      />
                    </svg>
                    
                    {/* Centered Score */}
                    <div className="absolute text-center">
                      <span className="text-2xl font-black text-white">{analysis.score}</span>
                      <span className="text-slate-500 text-[10px] font-bold block -mt-1">/100</span>
                    </div>
                  </div>

                  <div className={`mt-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getScoreBgClass(analysis.score)}`}>
                    {analysis.score < 40 ? 'Low Strength' : analysis.score < 70 ? 'Moderate Buzz' : 'High Virality 🔥'}
                  </div>
                </div>
              </div>

              {/* 2. Real-time Tips List */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Actionable Tips
                </span>
                
                <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                  {analysis.tips && analysis.tips.length > 0 ? (
                    analysis.tips.map((tip, i) => (
                      <div key={i} className="flex items-start space-x-2 bg-slate-950/30 p-2.5 rounded-xl border border-slate-900 text-[11px] leading-relaxed text-slate-300">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded-xl text-[11px] font-bold">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Post is fully optimized for organic reach!</span>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Call to Action (CTA) Injections */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  CTA Quick Add
                </span>
                
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Agree?', text: 'Agree? Let me know in the comments. 👇' },
                    { label: 'Let\'s connect', text: 'Let\'s connect to talk more about this! 🤝' },
                    { label: 'Portfolio link', text: 'Check my portfolio in my profile for details! 📁' },
                    { label: 'Share thoughts', text: 'What is your take on this? Let\'s discuss below!' }
                  ].map((cta, idx) => (
                    <button
                      key={idx}
                      onClick={() => injectCta(cta.text)}
                      disabled={isGenerating}
                      className="px-2.5 py-1.5 bg-slate-950/60 hover:bg-slate-900/80 text-[10px] font-bold rounded-lg border border-slate-800 text-slate-300 hover:text-white cursor-pointer transition-colors active:scale-95 flex items-center space-x-1"
                    >
                      <Plus className="w-3 h-3 text-[#0A66C2]" />
                      <span>{cta.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Hashtag Intelligence */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Hashtag Intelligence
                </span>

                <div className="space-y-1.5">
                  {(generatedPostData?.suggestedHashtags || ['#Networking', '#Careers', '#JobSearch', '#FutureOfWork', '#Growth']).map((tag, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-900 hover:border-slate-800 transition-colors"
                    >
                      <button 
                        onClick={() => injectHashtag(tag)}
                        disabled={isGenerating}
                        className="text-[11px] font-bold text-[#0A66C2] hover:text-sky-400 transition-colors text-left cursor-pointer"
                      >
                        {tag}
                      </button>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => copyHashtag(tag, idx)}
                          className="p-1 text-slate-500 hover:text-slate-200 transition-colors text-[10px] font-semibold cursor-pointer"
                        >
                          {copiedHashtagIndex === idx ? (
                            <span className="text-emerald-400">Copied</span>
                          ) : (
                            <Copy className="w-3 h-3 text-slate-400 hover:text-slate-350" />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Efficiency Quote Info Block */}
            <div className="mt-6 p-4 bg-[#0A66C2]/5 rounded-2xl border border-[#0A66C2]/10 flex items-start space-x-2.5">
              <Info className="w-4 h-4 text-[#0A66C2] flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-400 leading-normal">
                Double line breaks between sentences increase mobile engagement. Ensure your post uses formatting clean-up to prevent scroll fatigue.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default LinkedInGenerator;
