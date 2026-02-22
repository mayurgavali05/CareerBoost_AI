import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, Linkedin, MessageSquare, Plus, ArrowUpRight, Clock, Star, Zap } from 'lucide-react';

const Dashboard = () => {
    const tools = [
        { title: "Resumes", icon: <FileText className="w-5 h-5 text-[#F59E0B]" />, link: "/resume", count: 2 },
        { title: "Cover Letters", icon: <Mail className="w-5 h-5 text-[#F59E0B]" />, link: "/cover-letter", count: 5 },
        { title: "LinkedIn Content", icon: <Linkedin className="w-5 h-5 text-[#F59E0B]" />, link: "/linkedin", count: 12 },
        { title: "Interview Sessions", icon: <MessageSquare className="w-5 h-5 text-[#F59E0B]" />, link: "/interview", count: 3 },
    ];

    return (
        <div className="bg-[#0F172A] min-h-screen pb-20">
            {/* Header Area */}
            <div className="py-12 border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                        <div>
                            <div className="flex items-center space-x-2 text-[#F59E0B] text-xs font-bold uppercase tracking-widest mb-3">
                                <Zap className="w-4 h-4 fill-current" />
                                <span>Enterprise User</span>
                            </div>
                            <h1 className="text-3xl font-extrabold text-white tracking-tight">Professional Dashboard</h1>
                            <p className="text-[#E5E7EB] opacity-70 mt-2 max-w-md">Orchestrate your professional journey with precision and AI efficiency.</p>
                        </div>
                        <div className="mt-8 md:mt-0 flex space-x-4">
                            <button className="bg-white/5 text-white border border-white/10 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-white/10 transition-all">
                                Export Data
                            </button>
                            <button className="bg-[#F97316] text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#EA580C] transition-all shadow-lg shadow-[#F97316]/20 flex items-center">
                                <Plus className="w-5 h-5 mr-2" />
                                New Asset
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-[#E5E7EB]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {tools.map((tool, index) => (
                        <Link key={index} to={tool.link} className="bg-[#111827] p-8 rounded-2xl border border-white/5 hover:border-[#F97316]/30 transition-all group relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-[#F59E0B] opacity-20"></div>
                            <div className="flex items-center justify-between mb-8">
                                <div className="p-3 bg-[#0F172A] rounded-xl text-white group-hover:bg-[#F97316]/10 transition-all">
                                    {tool.icon}
                                </div>
                                <div className="text-right">
                                    <span className="text-3xl font-extrabold text-white group-hover:text-[#F97316] transition-all">{tool.count}</span>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">Total</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <h3 className="font-bold text-white group-hover:text-[#F97316] transition-all">{tool.title}</h3>
                                <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-[#F97316] transition-all" />
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Activity List */}
                    <div className="lg:col-span-2 bg-[#111827] rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
                        <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-[#151e33]/50">
                            <h2 className="font-extrabold text-white flex items-center tracking-tight">
                                <Clock className="w-5 h-5 mr-3 text-[#F59E0B]" />
                                Recent Activity
                            </h2>
                        </div>
                        <div className="divide-y divide-white/5">
                            {[
                                { name: "Senior Full Stack Architect.pdf", type: "Resume", time: "2 hours ago" },
                                { name: "Application Letter for Senior PM", type: "Cover Letter", time: "5 hours ago" },
                                { name: "Insight: The Future of Serverless", type: "LinkedIn", time: "Yesterday" },
                            ].map((item, i) => (
                                <div key={i} className="px-8 py-5 flex items-center justify-between hover:bg-white/5 transition-all group">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-[#0F172A] rounded-xl flex items-center justify-center mr-4 group-hover:rotate-12 transition-all">
                                            <FileText className="w-5 h-5 text-[#F59E0B]" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-sm">{item.name}</p>
                                            <p className="text-[10px] text-gray-500 mt-1 font-bold uppercase tracking-widest flex items-center">
                                                <span className="text-[#F97316] mr-3">{item.type}</span>
                                                {item.time}
                                            </p>
                                        </div>
                                    </div>
                                    <Link to="#" className="text-[#E5E7EB] font-bold text-[10px] px-4 py-2 bg-white/5 hover:bg-[#F97316] hover:text-white rounded-lg transition-all uppercase tracking-widest">
                                        Edit
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="space-y-6">
                        <div className="bg-[#111827] p-8 rounded-2xl border border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                <Star className="w-16 h-16 text-[#F59E0B] fill-current" />
                            </div>
                            <div className="flex items-center space-x-2 text-[#F59E0B] mb-6">
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-xs font-bold uppercase tracking-widest text-white opacity-60">Career Score</span>
                            </div>
                            <div className="text-5xl font-extrabold text-white mb-3">92<span className="text-xl text-[#F97316]">/100</span></div>
                            <p className="text-sm text-[#E5E7EB] opacity-60 leading-relaxed mb-8">Your profile performance is trending higher than 85% of peers in your field.</p>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-8">
                                <div className="h-full bg-[#F59E0B]" style={{ width: '92%' }}></div>
                            </div>
                            <button className="w-full bg-[#F97316] text-white py-4 rounded-xl font-bold text-sm hover:bg-[#EA580C] transition-all shadow-lg shadow-[#F97316]/10">
                                Improve Profile Score
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
