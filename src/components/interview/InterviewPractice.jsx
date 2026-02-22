import React, { useState } from 'react';
import { generateInterviewQuestions } from '../../services/aiService';
import { MessageSquare, Sparkles, ChevronDown, ChevronUp, CheckCircle2, Loader2, Target, Award, Shield } from 'lucide-react';

const InterviewPractice = () => {
    const [formData, setFormData] = useState({
        role: '',
        experience: 'Intermediate'
    });
    const [questions, setQuestions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [activeQuestion, setActiveQuestion] = useState(null);

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const qnas = await generateInterviewQuestions(formData);
            setQuestions(qnas);
            setActiveQuestion(0);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleQuestion = (index) => {
        setActiveQuestion(activeQuestion === index ? null : index);
    };

    return (
        <div className="bg-[#FFFFFF] min-h-screen">
            {/* Feature Header */}
            <div className="bg-[#0F172A] border-b border-white/5 py-14 mb-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-2 text-[#F59E0B] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                        <Shield className="w-4 h-4" />
                        <span>Simulation Protocol X-1</span>
                    </div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">Professional Lab: Interview Mastery</h1>
                    <p className="text-gray-400 mt-3 max-w-xl font-medium leading-relaxed">Deconstruct behavioral scenarios and technical protocols with strategic AI-driven feedback loops.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
                <div className="max-w-4xl mx-auto mb-20">
                    <div className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-3 h-full bg-[#F59E0B] opacity-10"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-[#0F172A] mb-10">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-3">Target Role Architecture</label>
                                <select
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#F97316] outline-none transition-all appearance-none font-black text-sm text-[#0F172A]"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                >
                                    <option value="">Select Operational Role</option>
                                    <option value="Frontend Engineer">Frontend Architecture</option>
                                    <option value="Backend Engineer">System Operations</option>
                                    <option value="Product Manager">Product Strategy</option>
                                    <option value="UX Designer">Design Systems</option>
                                    <option value="Engineering Manager">Strategic Leadership</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-3">Experience Parameter</label>
                                <select
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#F97316] outline-none transition-all appearance-none font-black text-sm text-[#0F172A]"
                                    value={formData.experience}
                                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                >
                                    <option value="Junior">Operational Junior</option>
                                    <option value="Intermediate">Executive Professional</option>
                                    <option value="Senior">Senior Technical Partner</option>
                                    <option value="Lead">Principal Director / VP</option>
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={isLoading || !formData.role}
                            className="w-full bg-[#F97316] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-[#F97316]/20 hover:bg-[#EA580C] transition-all relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            {isLoading ? (
                                <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                            ) : (
                                <span className="flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 mr-3 group-hover:scale-110 transition-all text-[#FFFBEB]" />
                                    Initialize Scenario Engine
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {questions.length > 0 && (
                    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                        <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-100">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-[#0F172A] rounded-2xl">
                                    <Target className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-2xl font-black text-[#0F172A] tracking-tight">Assessment Protocol: {formData.role}</h2>
                            </div>
                            <span className="text-[10px] font-black text-[#F97316] bg-[#F97316]/5 px-6 py-2 rounded-full border border-[#F97316]/10 uppercase tracking-[0.3em]">Recruiter Verified</span>
                        </div>

                        {questions.map((item, index) => (
                            <div key={index} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all transform hover:scale-[1.01]">
                                <button
                                    onClick={() => toggleQuestion(index)}
                                    className={`w-full px-10 py-8 flex justify-between items-center text-left transition-all ${activeQuestion === index ? 'bg-[#0F172A] text-white' : 'hover:bg-[#FFFBEB]/50'}`}
                                >
                                    <div className="flex items-center space-x-8">
                                        <span className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base border-2 ${activeQuestion === index ? 'bg-[#F97316] border-[#F97316] text-white' : 'bg-white border-[#0F172A]/10 text-[#0F172A]'}`}>
                                            0{index + 1}
                                        </span>
                                        <h3 className="font-black tracking-tight text-xl">{item.question}</h3>
                                    </div>
                                    {activeQuestion === index ? <ChevronUp className="text-[#F59E0B]" /> : <ChevronDown className="text-[#0F172A]/20" />}
                                </button>

                                {activeQuestion === index && (
                                    <div className="px-14 pb-12 pt-8 border-t border-white/5 bg-[#0F172A] text-white animate-in slide-in-from-top-6 duration-500">
                                        <div className="flex items-start space-x-6">
                                            <div className="mt-1 flex-shrink-0 p-2 bg-[#F59E0B] rounded-xl shadow-lg shadow-[#F59E0B]/20">
                                                <Award className="w-5 h-5 text-[#0F172A]" />
                                            </div>
                                            <div className="space-y-6">
                                                <p className="text-[10px] font-black text-[#F59E0B] uppercase tracking-[0.4em]">Response Strategy Blueprint</p>
                                                <p className="text-[#E5E7EB] leading-[1.8] text-base italic font-semibold border-l-4 border-[#F59E0B]/30 pl-8 py-2">
                                                    "{item.answer}"
                                                </p>
                                                <div className="pt-6 flex flex-wrap gap-8 text-[10px] font-black uppercase tracking-widest text-gray-500">
                                                    <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> STAR Methodology</span>
                                                    <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> Executive Narrative</span>
                                                    <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> Domain Proficiency</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default InterviewPractice;
