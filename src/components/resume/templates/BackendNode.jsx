import React from 'react';

const BackendNodeTemplate = ({ data }) => {
    return (
        <div className="p-8 text-[#111827] font-sans leading-tight text-xs bg-white">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-extrabold tracking-tighter text-[#0F172A]">{data.fullName || 'ENGINEER_NAME'}</h1>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    {data.email} • {data.phone} • {data.location}
                </div>
            </div>

            {/* Skills - Critical for Backend */}
            <div className="mb-6">
                <h2 className="text-[11px] font-black uppercase tracking-[0.3em] mb-3 text-[#F97316]">System Architecture & Core</h2>
                <p className="bg-gray-50 p-3 rounded border border-gray-100 font-mono leading-relaxed">
                    {data.skills}
                </p>
            </div>

            {/* Experience */}
            <div className="mb-6">
                <h2 className="text-[11px] font-black uppercase tracking-[0.3em] mb-3 text-[#F97316]">Execution History</h2>
                {data.experience && data.experience.map((exp, i) => (
                    <div key={i} className="mb-4">
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-[#0F172A]">{exp.company}</span>
                            <span className="text-[9px] font-bold opacity-40">{exp.duration}</span>
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-gray-500 mb-2">{exp.position}</div>
                        <p className="pl-4 border-l-2 border-gray-100">{exp.description}</p>
                    </div>
                ))}
            </div>

            {/* Projects */}
            <div className="mb-6">
                <h2 className="text-[11px] font-black uppercase tracking-[0.3em] mb-3 text-[#F97316]">Technical Benchmarks</h2>
                <div className="grid grid-cols-1 gap-4">
                    {data.projects && data.projects.map((proj, i) => (
                        <div key={i} className="p-3 border border-gray-100 rounded-lg">
                            <div className="font-bold mb-1">{proj.name}</div>
                            <p className="opacity-70">{proj.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Education & Certs */}
            <div className="grid grid-cols-2 gap-8 pt-4 border-t border-gray-100">
                <div>
                    <h2 className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-50">Academics</h2>
                    {data.education && data.education.map((edu, i) => (
                        <div key={i} className="mb-1">
                            <div className="font-bold">{edu.school}</div>
                            <div className="text-[10px]">{edu.degree} • {edu.year}</div>
                        </div>
                    ))}
                </div>
                <div>
                    <h2 className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-50">Certifications</h2>
                    {data.certifications && data.certifications.map((cert, i) => (
                        <div key={i} className="text-[10px] mb-1">• {cert.name} ({cert.year})</div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BackendNodeTemplate;
