import React, { useState } from 'react';
import { generateLinkedInPost } from '../../services/aiService';
import { Copy, Sparkles, Linkedin, Target, User, MessageSquare, Loader2, Globe, TrendingUp, Zap } from 'lucide-react';

const LinkedInGenerator = () => {
    const [formData, setFormData] = useState({
        role: '',
        experience: 'Intermediate',
        topic: ''
    });
    const [generatedPost, setGeneratedPost] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const post = await generateLinkedInPost(formData);
            setGeneratedPost(post);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedPost);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const formatPost = (text) => {
        const lines = text.split('\n');
        if (lines.length > 0) {
            return (
                <div className="whitespace-pre-wrap font-sans text-sm text-[#111827] tracking-tight leading-relaxed">
                    <span className="font-black text-[#0F172A] block mb-1 text-base">{lines[0]}</span>
                    {lines.length > 1 && <span className="font-black text-[#0F172A] block mb-4">{lines[1]}</span>}
                    <div className="opacity-90">{lines.slice(2).join('\n')}</div>
                </div>
            );
        }
        return text;
    };

    return (
        <div className="bg-[#FFFFFF] min-h-screen">
            {/* Feature Header */}
            <div className="bg-[#0F172A] border-b border-white/5 py-14 mb-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-2 text-[#F59E0B] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                        <TrendingUp className="w-4 h-4" />
                        <span>Network Authority Engine</span>
                    </div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">Social Capital Catalyst</h1>
                    <p className="text-gray-400 mt-3 max-w-xl font-medium leading-relaxed">Engineer viral-ready narratives designed to maximize reach and establish domain authority in the enterprise ecosystem.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Form Side */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl space-y-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-[0.02]">
                                <Linkedin className="w-32 h-32 text-[#0F172A]" />
                            </div>

                            <div className="space-y-6 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Your Focus Area</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3.5 w-4 h-4 text-[#F97316]" />
                                            <input
                                                type="text"
                                                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#0F172A] outline-none transition-all font-bold text-[#111827] text-sm"
                                                placeholder="e.g. AI Strategy"
                                                value={formData.role}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Seniority Bracket</label>
                                        <div className="relative">
                                            <Zap className="absolute left-3 top-3.5 w-4 h-4 text-[#F97316]" />
                                            <select
                                                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#0F172A] outline-none transition-all appearance-none font-bold text-[#111827] text-sm"
                                                value={formData.experience}
                                                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                            >
                                                <option value="Entry">Entry Level</option>
                                                <option value="Intermediate">Executive Core</option>
                                                <option value="Senior">Thought Leader / SVPl</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Core Insight / Mission</label>
                                    <textarea
                                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#0F172A] outline-none transition-all h-36 resize-none text-sm leading-relaxed text-[#111827] font-medium"
                                        placeholder="Describe the professional breakthrough or lesson you want to broadcast..."
                                        value={formData.topic}
                                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                                    />
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={isLoading || !formData.role || !formData.topic}
                                    className="w-full bg-[#F97316] text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#EA580C] transition-all shadow-2xl shadow-[#F97316]/30 group"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                    ) : (
                                        <Sparkles className="w-5 h-5 mr-3 group-hover:rotate-12 transition-all" />
                                    )}
                                    Initialize Synthesis
                                </button>
                            </div>
                        </div>

                        <div className="p-8 bg-[#0F172A] rounded-3xl border border-white/5 flex items-center space-x-6">
                            <div className="p-4 bg-[#F59E0B]/10 rounded-2xl shadow-inner">
                                <TrendingUp className="w-6 h-6 text-[#F59E0B]" />
                            </div>
                            <div>
                                <h4 className="text-white font-black text-[10px] mb-1 uppercase tracking-[0.2em]">Efficiency Protocol</h4>
                                <p className="text-gray-400 text-xs leading-relaxed font-bold">Posts with disruptive hooks and structured listicles see 4.2x higher conversion.</p>
                            </div>
                        </div>
                    </div>

                    {/* Engagement Predictor */}
                    <div className="lg:col-span-7">
                        {generatedPost ? (
                            <div className="bg-white p-0 rounded-[2rem] border border-gray-100 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] flex flex-col h-full overflow-hidden animate-in zoom-in-95 duration-700">
                                {/* LinkedIn Simulator Bar */}
                                <div className="bg-white px-10 py-8 border-b border-gray-50 flex items-center justify-between">
                                    <div className="flex items-center space-x-5">
                                        <div className="w-14 h-14 bg-[#0F172A] rounded-full flex items-center justify-center text-white ring-8 ring-[#0F172A]/5">
                                            <User className="w-7 h-7" />
                                        </div>
                                        <div>
                                            <div className="font-black text-[#0F172A] text-base tracking-tight">Strategy Vector Preview</div>
                                            <div className="text-[10px] text-[#F97316] font-black uppercase tracking-[0.2em] mt-1">Ready for Deployment</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={copyToClipboard}
                                        className={`bg-[#F97316] text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isCopied ? 'bg-green-600' : 'hover:bg-[#EA580C]'
                                            }`}
                                    >
                                        <Copy className="w-4 h-4 mr-2" />
                                        {isCopied ? 'Secured' : 'Broadcast'}
                                    </button>
                                </div>

                                <div className="p-12 flex-grow bg-white">
                                    <div className="max-w-xl mx-auto border-l-4 border-[#F59E0B]/20 pl-8 py-2">
                                        {formatPost(generatedPost)}
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-8 border-t border-gray-50 flex items-center justify-center space-x-16 opacity-30 grayscale hover:grayscale-0 transition-all">
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#0F172A] uppercase tracking-widest"><MessageSquare className="w-4 h-4" /> <span>Engage</span></div>
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#0F172A] uppercase tracking-widest"><TrendingUp className="w-4 h-4" /> <span>Amplify</span></div>
                                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#0F172A] uppercase tracking-widest"><Globe className="w-4 h-4" /> <span>Broadcast</span></div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-[#FFFBEB]/40 border-4 border-dashed border-[#F59E0B]/10 rounded-3xl flex flex-col items-center justify-center p-24 text-center h-full group">
                                <Linkedin className="w-20 h-20 text-[#F59E0B] mb-8 group-hover:rotate-12 transition-all opacity-20" />
                                <h3 className="text-3xl font-black text-[#0F172A] mb-4 tracking-tight">Social Network Simulator</h3>
                                <p className="text-gray-400 max-w-sm text-sm leading-relaxed font-bold">
                                    Your strategic content manifest will be rendered here in a high-fidelity environment once synthesized by CareerBoost AI.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LinkedInGenerator;
