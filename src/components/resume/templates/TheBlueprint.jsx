import React from 'react';

const TheBlueprint = ({ data = {} }) => {
  const {
    fullName = '',
    email = '',
    phone = '',
    location = '',
    summary = '',
    skills = '',
    experience = [],
    education = [],
    projects = [],
    certifications = []
  } = data;

  const skillsArray = skills
    ? skills.split(',').map(s => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="bg-white w-[210mm] min-h-[297mm] mx-auto p-12 border-t-[12px] border-blue-700 font-sans print:shadow-none shadow-xl text-slate-800 flex flex-col justify-between" id="resume-content">
      <div>
        {/* Header */}
        <div className="flex justify-between items-start mb-8 border-b-2 border-slate-100 pb-6">
          <div>
            <h1 className="text-3xl font-light tracking-tighter text-blue-900 uppercase">
              {fullName || "Full Name"}
            </h1>
            {experience[0]?.position && (
              <p className="text-blue-600 font-bold tracking-widest text-xs mt-1 uppercase">{experience[0].position}</p>
            )}
          </div>
          <div className="text-right text-xs space-y-1 text-slate-500">
            <p>{email}</p>
            <p>{phone}</p>
            <p>{location}</p>
          </div>
        </div>

        {/* Grid Layout for Content */}
        <div className="grid grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="col-span-8 space-y-8">
            {summary && (
              <section>
                <h2 className="text-xs font-black uppercase text-blue-800 border-l-4 border-blue-700 pl-3 mb-3">Executive Summary</h2>
                <p className="text-xs leading-relaxed text-slate-600">{summary}</p>
              </section>
            )}

            {experience.length > 0 && (
              <section>
                <h2 className="text-xs font-black uppercase text-blue-800 border-l-4 border-blue-700 pl-3 mb-4">Professional Experience</h2>
                <div className="space-y-6">
                  {experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-bold text-slate-800 text-xs">{exp.position}</h3>
                        <span className="text-[9px] font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded shrink-0 ml-2">{exp.duration}</span>
                      </div>
                      <p className="text-blue-600 text-[10px] font-bold mb-2 uppercase tracking-wide">{exp.company}</p>
                      <p className="text-xs text-slate-500 whitespace-pre-line pl-2 border-l border-slate-100">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects.length > 0 && (
              <section>
                <h2 className="text-xs font-black uppercase text-blue-800 border-l-4 border-blue-700 pl-3 mb-4">Featured Projects</h2>
                <div className="space-y-4">
                  {projects.map((proj, i) => (
                    <div key={i} className="p-3 bg-slate-50/50 rounded border border-slate-100">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-xs text-slate-800 uppercase">{proj.name}</h4>
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[10px] text-blue-700 font-bold hover:underline shrink-0 ml-2">
                            Link
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="col-span-4 space-y-8">
            {skillsArray.length > 0 && (
              <section>
                <h2 className="text-xs font-black uppercase text-blue-800 mb-3 tracking-wider">Technical Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {skillsArray.map((skill, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-50 text-slate-700 text-[10px] font-medium rounded border border-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {education.length > 0 && (
              <section>
                <h2 className="text-xs font-black uppercase text-blue-800 mb-3 tracking-wider">Education</h2>
                {education.map((edu, i) => (
                  <div key={i} className="mb-3 last:mb-0">
                    <p className="font-bold text-xs">{edu.degree}</p>
                    <p className="text-slate-500 text-[10px] italic">{edu.school}</p>
                    <p className="text-blue-600 text-[9px] font-bold">{edu.year}</p>
                  </div>
                ))}
              </section>
            )}

            {certifications.length > 0 && certifications[0]?.name && (
              <section>
                <h2 className="text-xs font-black uppercase text-blue-800 mb-3 tracking-wider">Certifications</h2>
                <div className="space-y-2">
                  {certifications.map((cert, i) => (
                    <div key={i} className="text-xs bg-slate-50 p-2.5 rounded border border-slate-200">
                      <span className="font-bold text-slate-800 block text-[11px]">{cert.name}</span>
                      {cert.issuer && <span className="text-[9px] text-slate-500 block mt-0.5">{cert.issuer} ({cert.year})</span>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="p-4 bg-blue-900 text-white rounded-xl">
              <h2 className="text-[10px] font-bold uppercase tracking-widest mb-2">Core Impact</h2>
              <p className="text-[11px] leading-snug opacity-80 italic">"Driving efficiency through structured problem solving and scalable architecture."</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheBlueprint;
