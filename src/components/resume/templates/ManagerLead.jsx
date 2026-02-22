import React from 'react';

const ManagerLeadTemplate = ({ data }) => {
    return (
        <div className="p-10 text-[#111827] font-sans leading-relaxed text-sm bg-white">
            {/* Header */}
            <div className="text-center mb-10 border-b-4 border-[#0F172A] pb-6">
                <h1 className="text-4xl font-black uppercase tracking-tighter text-[#0F172A] mb-2">{data.fullName || 'LEAD_NAME'}</h1>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest flex justify-center space-x-4">
                    <span>{data.email}</span>
                    <span>•</span>
                    <span>{data.phone}</span>
                    <span>•</span>
                    <span>{data.location}</span>
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-10 text-center px-10">
                    <p className="italic text-gray-600 font-serif leading-7">"{data.summary}"</p>
                </div>
            )}

            {/* Professional Summary/Skills for Leaders */}
            <div className="mb-10">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-4 text-center border-y border-gray-100 py-2">Strategic Core</h2>
                <p className="text-xs text-center font-bold tracking-tight px-12 leading-relaxed uppercase">
                    {data.skills}
                </p>
            </div>

            {/* Experience - Critical for Leaders */}
            <div className="mb-10">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-6 text-center border-b border-gray-100 pb-2">Leadership Trajectory</h2>
                {data.experience && data.experience.map((exp, i) => (
                    <div key={i} className="mb-8 last:mb-0">
                        <div className="flex justify-between items-baseline mb-2">
                            <span className="font-black text-sm uppercase text-[#0F172A]">{exp.company}</span>
                            <span className="text-[10px] font-black text-gray-400 uppercase">{exp.duration}</span>
                        </div>
                        <div className="text-xs font-black text-[#F97316] uppercase tracking-widest mb-3">{exp.position}</div>
                        <p className="text-xs font-medium leading-6 text-gray-700">{exp.description}</p>
                    </div>
                ))}
            </div>

            {/* Education & Certs */}
            <div className="grid grid-cols-2 gap-12 pt-8 border-t border-gray-100">
                <div>
                    <h2 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-50">Academic Credentials</h2>
                    {data.education && data.education.map((edu, i) => (
                        <div key={i} className="mb-4">
                            <div className="font-black text-xs uppercase">{edu.school}</div>
                            <div className="text-xs italic text-gray-500">{edu.degree} — {edu.year}</div>
                        </div>
                    ))}
                </div>
                <div>
                    <h2 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-50">Professional Certifications</h2>
                    {data.certifications && data.certifications.map((cert, i) => (
                        <div key={i} className="text-xs mb-2 font-bold">• {cert.name} <span className="text-gray-400 font-normal">[{cert.year}]</span></div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManagerLeadTemplate;
