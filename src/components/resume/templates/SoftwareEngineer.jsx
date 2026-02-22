import React from 'react';

const SoftwareEngineerTemplate = ({ data }) => {
    return (
        <div className="p-8 text-[#111827] font-mono leading-tight text-xs bg-white">
            {/* Header */}
            <div className="mb-6 border-b border-gray-800 pb-2">
                <h1 className="text-2xl font-black">{data.fullName || 'DEVELOPER_NAME'}</h1>
                <div className="mt-1">
                    {data.email} | {data.phone} | {data.location}
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-6">
                    <h2 className="bg-gray-800 text-white px-2 py-0.5 inline-block font-bold mb-2">SUMMARY</h2>
                    <p>{data.summary}</p>
                </div>
            )}

            {/* Skills - Prioritized for engineers */}
            <div className="mb-6">
                <h2 className="bg-gray-800 text-white px-2 py-0.5 inline-block font-bold mb-2">TECH_STACK</h2>
                <p className="leading-relaxed">{data.skills}</p>
            </div>

            {/* Experience */}
            <div className="mb-6">
                <h2 className="bg-gray-800 text-white px-2 py-0.5 inline-block font-bold mb-2">PROFESSIONAL_PATH</h2>
                {data.experience && data.experience.map((exp, i) => (
                    <div key={i} className="mb-4">
                        <div className="flex justify-between font-black uppercase">
                            <span>{exp.company} // {exp.position}</span>
                            <span>{exp.duration}</span>
                        </div>
                        <p className="mt-1 whitespace-pre-wrap">{exp.description}</p>
                    </div>
                ))}
            </div>

            {/* Projects */}
            <div className="mb-6">
                <h2 className="bg-gray-800 text-white px-2 py-0.5 inline-block font-bold mb-2">CODE_LAB</h2>
                {data.projects && data.projects.map((proj, i) => (
                    <div key={i} className="mb-3">
                        <div className="flex justify-between font-black">
                            <span>{proj.name}</span>
                            <span className="font-normal opacity-60 italic">{proj.link}</span>
                        </div>
                        <p className="mt-0.5">{proj.description}</p>
                    </div>
                ))}
            </div>

            {/* Education & Certs */}
            <div className="grid grid-cols-2 gap-8">
                <div>
                    <h2 className="font-black border-b border-gray-400 mb-2">ACADEMICS</h2>
                    {data.education && data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <div className="font-bold">{edu.school}</div>
                            <div className="opacity-70">{edu.degree} // {edu.year}</div>
                        </div>
                    ))}
                </div>
                <div>
                    <h2 className="font-black border-b border-gray-400 mb-2">CERTIFICATIONS</h2>
                    {data.certifications && data.certifications.map((cert, i) => (
                        <div key={i} className="mb-1">
                            • {cert.name} [{cert.year}]
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SoftwareEngineerTemplate;
