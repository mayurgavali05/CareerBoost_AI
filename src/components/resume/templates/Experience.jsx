import React from 'react';

const ExperienceTemplate = ({ data }) => {
    return (
        <div className="p-8 text-[#111827] font-sans leading-relaxed text-sm bg-white">
            {/* Header */}
            <div className="mb-8 border-l-4 border-[#0F172A] pl-4">
                <h1 className="text-3xl font-black uppercase tracking-tight text-[#0F172A]">{data.fullName || 'Your Name'}</h1>
                <div className="text-xs mt-1 font-bold text-gray-500 uppercase tracking-widest">
                    {data.email} {data.phone && ` | ${data.phone}`} {data.location && ` | ${data.location}`}
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-8">
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-3 text-[#0F172A]">Executive Summary</h2>
                    <p className="text-xs leading-relaxed">{data.summary}</p>
                </div>
            )}

            {/* Experience - Prioritized */}
            <div className="mb-8">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-4 text-[#0F172A]">Professional Experience</h2>
                {data.experience && data.experience.map((exp, i) => (
                    <div key={i} className="mb-5 last:mb-0">
                        <div className="flex justify-between items-baseline mb-1">
                            <span className="font-black text-xs uppercase tracking-tight">{exp.company}</span>
                            <span className="text-[10px] font-bold text-gray-500">{exp.duration}</span>
                        </div>
                        <div className="text-xs font-bold text-[#F97316] mb-2">{exp.position}</div>
                        <p className="text-xs pl-2 border-l border-gray-100">{exp.description}</p>
                    </div>
                ))}
            </div>

            {/* Skills */}
            {data.skills && (
                <div className="mb-8">
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-3 text-[#0F172A]">Core Competencies</h2>
                    <p className="text-xs leading-loose">{data.skills}</p>
                </div>
            )}

            {/* Education */}
            <div className="mb-8">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-3 text-[#0F172A]">Education</h2>
                {data.education && data.education.map((edu, i) => (
                    <div key={i} className="mb-2">
                        <div className="flex justify-between font-bold text-xs uppercase tracking-tight">
                            <span>{edu.school}</span>
                            <span className="text-[10px] text-gray-400">{edu.year}</span>
                        </div>
                        <div className="text-xs italic">{edu.degree}</div>
                    </div>
                ))}
            </div>

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && data.certifications[0].name && (
                <div className="mb-6">
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-3 text-[#0F172A]">Certifications</h2>
                    <div className="grid grid-cols-2 gap-2">
                        {data.certifications.map((cert, i) => (
                            <div key={i} className="text-xs">
                                • <span className="font-bold">{cert.name}</span> ({cert.year})
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExperienceTemplate;
