import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, Linkedin, MessageSquare, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
    const features = [
        {
            title: "ATS Resume Builder",
            description: "Recruiter-approved templates that bypass tracking systems with precision.",
            icon: <FileText className="w-6 h-6 text-[#F59E0B]" />,
            link: "/resume",
        },
        {
            title: "Cover Letter AI",
            description: "Generate high-conversion cover letters tailored to specific requirements.",
            icon: <Mail className="w-6 h-6 text-[#F59E0B]" />,
            link: "/cover-letter",
        },
        {
            title: "LinkedIn Influence",
            description: "Strategic content generation to position you as an industry leader.",
            icon: <Linkedin className="w-6 h-6 text-[#F59E0B]" />,
            link: "/linkedin",
        },
        {
            title: "Interview Mastery",
            description: "AI-driven simulation and feedback for role-specific preparation.",
            icon: <MessageSquare className="w-6 h-6 text-[#F59E0B]" />,
            link: "/interview",
        }
    ];

    return (
        <div className="bg-[#FFFFFF]">
            {/* Hero Section */}
            <section className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                        <div className="lg:col-span-12 text-center lg:text-left">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 rounded-full text-[#F59E0B] text-xs font-bold uppercase tracking-widest mb-8 border border-white/10">
                                <ShieldCheck className="w-4 h-4" />
                                <span>Enterprise Career Intelligence</span>
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                                Accelerate Your <br />
                                <span className="text-[#F97316]">Professional Trajectory</span>
                            </h1>
                            <p className="max-w-2xl mx-auto lg:mx-0 text-xl text-[#E5E7EB] mb-12 leading-relaxed opacity-90">
                                The strategic command center for modern professionals. Build resumes, automate networking, and master interviews with precision-engineered AI tools.
                            </p>
                            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
                                <Link to="/resume" className="bg-[#F97316] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#EA580C] transition-all shadow-xl shadow-[#F97316]/20 flex items-center justify-center">
                                    Start Building
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                                <Link to="/dashboard" className="bg-white/5 text-white border border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center">
                                    Access Dashboard
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="py-24 bg-[#FFFFFF]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-[#0F172A] text-xs font-bold uppercase tracking-[0.3em] mb-4">Core Capabilities</h2>
                        <h3 className="text-4xl font-extrabold text-[#0F172A] tracking-tight">Engineered Tools for the <span className="text-[#F97316]">Modern Market</span></h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <Link
                                key={index}
                                to={feature.link}
                                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1 block h-full flex flex-col"
                            >
                                <div className="mb-6 p-4 bg-[#0F172A] rounded-2xl w-fit group-hover:bg-[#F97316] transition-all shadow-lg shadow-[#0F172A]/10">
                                    {React.cloneElement(feature.icon, { className: 'w-6 h-6 text-white' })}
                                </div>
                                <h3 className="text-xl font-bold text-[#0F172A] mb-4">{feature.title}</h3>
                                <p className="text-gray-500 text-sm mb-8 leading-relaxed flex-grow">
                                    {feature.description}
                                </p>
                                <span className="text-[#F97316] font-bold text-xs uppercase tracking-widest inline-flex items-center group-hover:translate-x-2 transition-all">
                                    Launch Tool <ArrowRight className="ml-2 w-4 h-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-[#FFFBEB]">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <Zap className="w-12 h-12 text-[#F59E0B] mx-auto mb-8" />
                    <h2 className="text-3xl font-extrabold text-[#0F172A] mb-6">Built for Global Professionals</h2>
                    <p className="max-w-2xl mx-auto text-gray-600 mb-12 font-medium">Whether you're entering the workforce or leading it, our platform provides the tools you need to stay ahead.</p>
                    <Link to="/resume" className="bg-[#F97316] text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-[#EA580C] transition-all shadow-xl shadow-[#F97316]/20 inline-flex">
                        Join 10,000+ Users
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
