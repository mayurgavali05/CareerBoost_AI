import React, { useState, useEffect } from 'react';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';
import useLocalStorage from '../../hooks/useLocalStorage';
import { getAtsScore, optimizeResumeContent } from '../../services/aiService';
import {
    Download, Save, Layout, FileText, Zap,
    ChevronDown, Target, Sparkles, Loader2, BarChart
} from 'lucide-react';

const ResumeBuilder = () => {
    const [resumeData, setResumeData] = useLocalStorage('careerboost-resume-v2', {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        summary: '',
        skills: '',
        experience: [{ company: '', position: '', duration: '', description: '' }],
        education: [{ school: '', degree: '', year: '' }],
        projects: [{ name: '', description: '', link: '' }],
        certifications: [{ name: '', issuer: '', year: '' }]
    });

    const [templateId, setTemplateId] = useState('experienced');
    const [atsScore, setAtsScore] = useState(null);
    const [isCalculating, setIsCalculating] = useState(false);
    const [isOptimizing, setIsOptimizing] = useState(false);

    const templates = [
        { id: 'fresher', name: 'Fresher' },
        { id: 'experienced', name: 'Experienced' },
        { id: 'software-engineer', name: 'Software Engineer' },
        { id: 'backend-node', name: 'Backend / Node.js' },
        { id: 'manager-lead', name: 'Manager / Lead' }
    ];

    useEffect(() => {
        handleCalculateAts();
    }, [resumeData]);

    const handleCalculateAts = async () => {
        setIsCalculating(true);
        const score = await getAtsScore(resumeData);
        setAtsScore(score);
        setIsCalculating(false);
    };

    const handleOptimize = async () => {
        setIsOptimizing(true);
        const optimizedData = await optimizeResumeContent(resumeData);
        setResumeData(optimizedData);
        setIsOptimizing(false);
    };

    const handleUpdate = (field, value) => {
        setResumeData(prev => ({ ...prev, [field]: value }));
    };

    const handleListUpdate = (key, index, field, value) => {
        const list = [...resumeData[key]];
        list[index][field] = value;
        setResumeData(prev => ({ ...prev, [key]: list }));
    };

    const addListItem = (key, skeleton) => {
        setResumeData(prev => ({
            ...prev,
            [key]: [...prev[key], skeleton]
        }));
    };

    const removeListItem = (key, index) => {
        if (!resumeData[key] || resumeData[key].length <= 1) return;
        const list = [...resumeData[key]];
        list.splice(index, 1);
        setResumeData(prev => ({ ...prev, [key]: list }));
    };

    return (
        <div className="bg-[#FFFFFF] min-h-screen">
            {/* Feature Header */}
            <div className="bg-[#0F172A] border-b border-white/5 py-10 mb-8 sticky top-16 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0 text-center lg:text-left">
                        <div>
                            <div className="flex items-center justify-center lg:justify-start space-x-2 text-[#F59E0B] text-xs font-black uppercase tracking-[0.2em] mb-3">
                                <Target className="w-4 h-4" />
                                <span>Enterprise Architect</span>
                            </div>
                            <h1 className="text-3xl font-extrabold text-white tracking-tight">Advanced ATS Resume Engine</h1>
                            <p className="text-gray-400 mt-2 max-w-lg font-medium opacity-80 text-sm">Design mission-critical career assets optimized for high-performance enterprise role alignment.</p>
                        </div>

                        <div className="flex flex-wrap justify-center lg:justify-end gap-3">
                            {/* Template Switcher */}
                            <div className="relative group">
                                <div className="flex items-center bg-white/5 border border-white/20 rounded-xl px-4 py-2.5 text-white text-xs font-bold cursor-pointer hover:bg-white/10 transition-all">
                                    <Layout className="w-4 h-4 mr-2 text-[#F59E0B]" />
                                    <span>Template: {templates.find(t => t.id === templateId)?.name}</span>
                                    <ChevronDown className="ml-2 w-3 h-3 opacity-50" />
                                </div>
                                <div className="absolute top-full right-0 mt-2 w-56 bg-[#111827] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                                    {templates.map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => setTemplateId(t.id)}
                                            className={`w-full text-left px-5 py-3 text-xs font-bold transition-all border-b border-white/5 last:border-0 ${templateId === t.id ? 'bg-[#F97316] text-white' : 'text-gray-300 hover:bg-white/5'
                                                }`}
                                        >
                                            {t.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleOptimize}
                                disabled={isOptimizing}
                                className="bg-white/5 text-white border border-white/20 px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-white/10 transition-all flex items-center shadow-lg"
                            >
                                {isOptimizing ? <Loader2 className="w-4 h-4 mr-2 animate-spin text-[#F59E0B]" /> : <Sparkles className="w-4 h-4 mr-2 text-[#F59E0B]" />}
                                AI Optimize
                            </button>

                            <button
                                className="bg-[#F97316] text-white px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-[#EA580C] transition-all shadow-xl shadow-[#F97316]/20 flex items-center"
                                onClick={() => window.print()}
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Export PDF
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Editor Side */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-8 max-h-[calc(100vh-200px)] overflow-y-auto pr-4 custom-scrollbar">
                        {/* ATS Score Insight */}
                        <div className="bg-[#0F172A] p-6 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 group-hover:scale-110 transition-transform">
                                <BarChart className="w-16 h-16 text-white" />
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Market Readiness Score</h3>
                                {isCalculating && <Loader2 className="w-3 h-3 text-[#F59E0B] animate-spin" />}
                            </div>
                            <div className="flex items-end space-x-3 mb-4">
                                <span className="text-4xl font-black text-white tracking-tighter">{atsScore || '--'}</span>
                                <span className="text-sm font-bold text-gray-400 mb-1">/ 100</span>
                                <span className={`ml-auto text-[10px] font-black px-3 py-1 rounded-full border ${atsScore > 80 ? 'bg-green-500/10 border-green-500/20 text-green-500' :
                                    atsScore > 50 ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' :
                                        'bg-red-500/10 border-red-500/20 text-red-500'
                                    }`}>
                                    {atsScore > 80 ? 'OPTIMIZED' : atsScore > 50 ? 'IMPROVING' : 'INCOMPLETE'}
                                </span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-1000 ${atsScore > 80 ? 'bg-green-500' : atsScore > 50 ? 'bg-[#F97316]' : 'bg-red-500'
                                        }`}
                                    style={{ width: `${atsScore || 0}%` }}
                                ></div>
                            </div>
                        </div>

                        <ResumeForm
                            data={resumeData}
                            onChange={handleUpdate}
                            onListChange={handleListUpdate}
                            addListItem={addListItem}
                            removeListItem={removeListItem}
                        />
                    </div>

                    {/* Preview Side */}
                    <div className="hidden xl:block xl:col-span-7 sticky top-48">
                        <div className="bg-[#0F172A] p-2 rounded-t-2xl border-x border-t border-white/10 flex items-center justify-center space-x-3">
                            <FileText className="w-3 h-3 text-[#F59E0B]" />
                            <p className="text-[10px] text-white/50 uppercase tracking-[0.3em] font-black">ATS High-Fidelity Simulator</p>
                        </div>
                        <div className="bg-[#FFFFFF] border-x border-b border-gray-100 shadow-2xl transform scale-[0.8] origin-top transition-all duration-500 hover:scale-[0.82]">
                            <ResumePreview data={resumeData} templateId={templateId} />
                        </div>
                        <div className="mt-8 p-4 bg-[#FFFBEB] border border-[#F59E0B]/10 rounded-xl text-center">
                            <p className="text-[10px] text-[#0F172A] font-black uppercase tracking-widest opacity-60">
                                Templates are engineered for maximum token visibility in major tracking protocols.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
