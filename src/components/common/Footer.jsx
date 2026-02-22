import React from 'react';
import { Sparkles, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#0F172A] border-t border-white/5 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-center md:text-left">
                    <div className="max-w-xs">
                        <div className="flex items-center justify-center md:justify-start space-x-2 mb-4 group">
                            <div className="p-1.5 bg-[#F97316] rounded-lg">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">
                                CareerBoost<span className="text-[#F97316]">AI</span>
                            </span>
                        </div>
                        <p className="text-[#E5E7EB] text-sm leading-relaxed opacity-70 font-medium">
                            Enterprise-grade career acceleration tools powered by advanced AI.
                        </p>
                    </div>

                    <div className="flex flex-col space-y-4 text-center md:text-left">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider">Product</h4>
                        <div className="flex flex-col space-y-2 text-[#E5E7EB] text-sm opacity-60">
                            <a href="#" className="hover:text-[#F97316] transition-colors">Resume Builder</a>
                            <a href="#" className="hover:text-[#F97316] transition-colors">Cover Letter</a>
                            <a href="#" className="hover:text-[#F97316] transition-colors">LinkedIn Content</a>
                            <a href="#" className="hover:text-[#F97316] transition-colors">Interview Practice</a>
                        </div>
                    </div>

                    <div className="flex flex-col space-y-4">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider">Social</h4>
                        <div className="flex space-x-4 text-gray-400">
                            <a href="#" className="hover:text-[#F97316] transition-colors bg-white/5 p-2 rounded-lg">
                                <Linkedin className="w-5 h-5 text-white" />
                            </a>
                            <a href="#" className="hover:text-[#F97316] transition-colors bg-white/5 p-2 rounded-lg">
                                <Twitter className="w-5 h-5 text-white" />
                            </a>
                            <a href="#" className="hover:text-[#F97316] transition-colors bg-white/5 p-2 rounded-lg">
                                <Github className="w-5 h-5 text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs gap-4">
                    <p>&copy; {new Date().getFullYear()} CareerBoost AI. Built for professionals.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
