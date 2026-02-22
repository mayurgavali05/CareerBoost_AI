import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const navLinks = [
        { name: 'Resume', path: '/resume' },
        { name: 'Cover Letter', path: '/cover-letter' },
        { name: 'LinkedIn', path: '/linkedin' },
        { name: 'Interview', path: '/interview' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full bg-[#0F172A] border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="p-1.5 bg-[#F97316] rounded-lg group-hover:bg-[#EA580C] transition-all">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">
                                CareerBoost<span className="text-[#F97316]">AI</span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:ml-10 md:flex md:space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3 py-2 text-sm font-medium transition-all ${location.pathname === link.path
                                        ? 'text-[#F97316]'
                                        : 'text-gray-300 hover:text-white'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center">
                        <Link to="/dashboard" className="bg-[#F97316] text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-[#EA580C] transition-all shadow-lg shadow-[#F97316]/20">
                            Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
