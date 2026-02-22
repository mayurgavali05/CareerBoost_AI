import React from 'react';

const FresherTemplate = ({ data }) => {
    return (
        <div className="p-8 text-[#111827] font-serif leading-relaxed text-sm bg-white">
            {/* Header */}
            <div className="text-center mb-6 border-b-2 border-gray-100 pb-4">
                <h1 className="text-2xl font-bold uppercase tracking-tight mb-1">{data.fullName || 'Your Name'}</h1>
                <div className="text-xs space-x-2">
                    <span>{data.email}</span>
                    {data.phone && <span>• {data.phone}</span>}
                    {data.location && <span>• {data.location}</span>}
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-200 mb-2">Summary</h2>
                    <p className="text-xs">{data.summary}</p>
                </div>
            )}

            {/* Education - Prioritized for Freshers */}
            <div className="mb-6">
                <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-200 mb-2">Education</h2>
                {data.education && data.education.map((edu, i) => (
                    <div key={i} className="mb-2">
                        <div className="flex justify-between font-bold text-xs">
                            <span>{edu.school}</span>
                            <span>{edu.year}</span>
                        </div>
                        <div className="text-xs italic">{edu.degree}</div>
                    </div>
                ))}
            </div>

            {/* Skills */}
            {data.skills && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-200 mb-2">Skills</h2>
                    <p className="text-xs">{data.skills}</p>
                </div>
            )}

            {/* Projects */}
            {data.projects && data.projects.length > 0 && data.projects[0].name && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-200 mb-2">Projects</h2>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between font-bold text-xs">
                                <span>{proj.name}</span>
                                {proj.link && <span className="text-[10px] font-normal">{proj.link}</span>}
                            </div>
                            <p className="text-xs mt-1">{proj.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Experience / Internships */}
            {data.experience && data.experience.length > 0 && data.experience[0].company && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-200 mb-2">Experience</h2>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-3">
                            <div className="flex justify-between font-bold text-xs">
                                <span>{exp.company}</span>
                                <span>{exp.duration}</span>
                            </div>
                            <div className="text-xs italic mb-1">{exp.position}</div>
                            <p className="text-xs">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && data.certifications[0].name && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-widest border-b border-gray-200 mb-2">Certifications</h2>
                    {data.certifications.map((cert, i) => (
                        <div key={i} className="text-xs mb-1">
                            <span className="font-bold">{cert.name}</span> {cert.issuer && ` — ${cert.issuer}`} {cert.year && `(${cert.year})`}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FresherTemplate;
