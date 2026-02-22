import React, { useState } from 'react';
import { generateCoverLetter } from '../../services/aiService';
import { Copy, Sparkles, Send, Briefcase, Building, FileText, Loader2, Target, Wand2 } from 'lucide-react';

const CoverLetter = () => {
    const [formData, setFormData] = useState({
        role: '',
        company: '',
        description: '',
        experience: 'Intermediate'
    });
    const [generatedLetter, setGeneratedLetter] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const letter = await generateCoverLetter(formData);
            setGeneratedLetter(letter);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedLetter);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="bg-[#FFFFFF] min-h-screen">
            {/* Feature Header */}
            <div className="bg-[#0F172A] border-b border-white/5 py-12 mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-2 text-[#F59E0B] text-xs font-bold uppercase tracking-[0.2em] mb-3">
                        <Target className="w-4 h-4" />
                        <span>Strategic Outreach Protocol</span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">Cover Letter Catalyst</h1>
                    <p className="text-gray-400 mt-2 max-w-lg font-medium text-sm">Synthesize hyper-targeted application narratives that resonate with enterprise hiring standards.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Controls */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl space-y-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-2 h-full bg-[#F97316]"></div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Target Title</label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-3 top-3.5 w-4 h-4 text-[#F59E0B]" />
                                            <input
                                                type="text"
                                                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#F97316] outline-none transition-all text-sm font-bold text-[#111827]"
                                                placeholder="e.g. Lead DevRel"
                                                value={formData.role}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Organization</label>
                                        <div className="relative">
                                            <Building className="absolute left-3 top-3.5 w-4 h-4 text-[#F59E0B]" />
                                            <input
                                                type="text"
                                                className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#F97316] outline-none transition-all text-sm font-bold text-[#111827]"
                                                placeholder="e.g. Microsoft"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Job Mission Details</label>
                                    <textarea
                                        className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#F97316] outline-none transition-all h-40 resize-none text-sm leading-relaxed font-medium text-[#111827]"
                                        placeholder="Input core competencies or job description requirements..."
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 text-center">Seniority Bracket</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['Entry', 'Expert', 'Strategic'].map((level) => (
                                            <button
                                                key={level}
                                                onClick={() => setFormData({ ...formData, experience: level })}
                                                className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${formData.experience === level
                                                        ? 'bg-[#0F172A] border-[#0F172A] text-white shadow-xl'
                                                        : 'bg-white border-gray-100 text-gray-400 hover:border-[#F59E0B] hover:text-[#0F172A]'
                                                    }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={isLoading || !formData.role || !formData.company}
                                    className="w-full bg-[#F97316] text-white py-4 rounded-xl font-bold text-base hover:bg-[#EA580C] transition-all shadow-xl shadow-[#F97316]/30 flex items-center justify-center group"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                    ) : (
                                        <Wand2 className="w-5 h-5 mr-3 group-hover:rotate-12 transition-all" />
                                    )}
                                    Construct Narrative
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Outcome Container */}
                    <div className="lg:col-span-7 h-full">
                        {generatedLetter ? (
                            <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-2xl flex flex-col h-full relative overflow-hidden animate-in fade-in duration-700">
                                <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
                                    <FileText className="w-64 h-64 text-[#0F172A]" />
                                </div>

                                <div className="flex justify-between items-center mb-10 border-b border-gray-50 pb-8 relative z-10">
                                    <div>
                                        <h3 className="font-black text-[#0F172A] text-xl tracking-tight">AI Generated Manifest</h3>
                                        <p className="text-[10px] text-[#F97316] font-black uppercase tracking-[0.2em] mt-1 italic">Engineered for Maximum Conversions</p>
                                    </div>
                                    <button
                                        onClick={copyToClipboard}
                                        className={`flex items-center text-[10px] font-black uppercase tracking-widest px-8 py-3 rounded-xl transition-all border-2 shadow-sm ${isCopied ? 'bg-green-50 border-green-200 text-green-600' : 'bg-[#FFFBEB] border-[#F59E0B]/10 text-[#0F172A] hover:bg-[#F59E0B] hover:text-white'
                                            }`}
                                    >
                                        <Copy className="w-4 h-4 mr-2" />
                                        {isCopied ? 'Secured' : 'Copy Content'}
                                    </button>
                                </div>

                                <textarea
                                    className="flex-grow w-full p-4 bg-transparent text-[#111827] leading-[2] font-serif outline-none resize-none text-base border-none relative z-10"
                                    value={generatedLetter}
                                    onChange={(e) => setGeneratedLetter(e.target.value)}
                                />

                                <div className="mt-12 pt-6 border-t border-gray-50 text-center relative z-10">
                                    <span className="text-[10px] text-gray-300 font-black uppercase tracking-[0.4em]">CareerBoost AI Propulsion Engine</span>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-[#FFFBEB]/50 border-4 border-dashed border-[#F59E0B]/10 rounded-3xl flex flex-col items-center justify-center p-20 text-center h-full group">
                                <div className="p-8 bg-white rounded-[2.5rem] shadow-2xl shadow-[#F59E0B]/5 mb-8 group-hover:scale-110 transition-all">
                                    <FileText className="w-16 h-16 text-[#F59E0B]" />
                                </div>
                                <h3 className="text-2xl font-black text-[#0F172A] mb-4 tracking-tight">Strategic Content Manifest</h3>
                                <p className="text-gray-400 max-w-sm text-sm leading-relaxed font-medium">
                                    Initialize mission parameters on the left. Our AI engine will synthesize an elite-tier application narrative here.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoverLetter;
