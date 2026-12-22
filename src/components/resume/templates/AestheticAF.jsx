import React from 'react';

const AestheticAF = ({ data = {} }) => {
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
    <div className="bg-[#FAF9F6] w-[210mm] min-h-[297mm] mx-auto shadow-2xl print:shadow-none font-sans overflow-hidden text-slate-850 flex flex-col justify-between" id="resume-content">
      <div>
        <div className="h-4 bg-gradient-to-r from-purple-300 via-indigo-200 to-pink-200" />
        <div className="p-10">
          <header className="flex justify-between items-end mb-10 border-b border-slate-200 pb-8">
            <div>
              <h1 className="text-4xl font-extralight text-[#3F3B6C] tracking-tighter break-words">{fullName || 'Your Name'}</h1>
              {experience[0]?.position && (
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mt-1">{experience[0].position}</p>
              )}
            </div>
            <div className="text-right text-[10px] font-medium text-slate-400 space-y-1 tracking-wider uppercase">
              <p>{email}</p>
              <p>{phone}</p>
              <p className="text-slate-500">{location}</p>
            </div>
          </header>

          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2 space-y-8">
              {summary && (
                <section>
                  <h2 className="text-xs font-bold text-[#3F3B6C] uppercase tracking-[0.25em] mb-3 underline decoration-purple-200 decoration-4 underline-offset-8">My Space</h2>
                  <p className="text-xs leading-relaxed text-slate-600">{summary}</p>
                </section>
              )}

              {experience.length > 0 && (
                <section>
                  <h2 className="text-xs font-bold text-[#3F3B6C] uppercase tracking-[0.25em] mb-4 underline decoration-indigo-200 decoration-4 underline-offset-8">Journey</h2>
                  <div className="space-y-6">
                    {experience.map((exp, i) => (
                      <div key={i} className="group">
                        <div className="flex justify-between font-bold text-xs text-slate-800">
                          <h3>{exp.position}</h3>
                          <span className="text-indigo-400 font-medium text-[10px]">{exp.duration}</span>
                        </div>
                        <p className="text-slate-400 uppercase text-[8px] font-bold mb-2 tracking-widest">{exp.company}</p>
                        <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line pl-2 border-l border-purple-100">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {projects.length > 0 && (
                <section>
                  <h2 className="text-xs font-bold text-[#3F3B6C] uppercase tracking-[0.25em] mb-4 underline decoration-pink-200 decoration-4 underline-offset-8">Creations</h2>
                  <div className="space-y-4">
                    {projects.map((proj, i) => (
                      <div key={i} className="group">
                        <div className="flex justify-between font-bold text-xs text-slate-800">
                          <h3>{proj.name}</h3>
                          {proj.link && (
                            <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-pink-400 text-[10px] font-bold hover:underline">
                              Link
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1.5">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-6">
              {skillsArray.length > 0 && (
                <div className="bg-[#F4F3F0] p-5 rounded-2xl border border-slate-200/60">
                  <h2 className="text-xs font-bold text-[#3F3B6C] mb-4 tracking-[0.2em] uppercase">Superpowers</h2>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsArray.map((s, i) => (
                      <span key={i} className="text-[9px] font-medium text-[#3F3B6C] bg-white px-2.5 py-1 rounded-full shadow-sm border border-slate-100">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {education.length > 0 && (
                <div className="bg-[#F4F3F0] p-5 rounded-2xl border border-slate-200/60">
                  <h2 className="text-xs font-bold text-[#3F3B6C] mb-4 tracking-[0.2em] uppercase">Qualifications</h2>
                  <div className="space-y-3">
                    {education.map((edu, i) => (
                      <div key={i} className="text-xs">
                        <p className="font-bold text-slate-800 leading-tight">{edu.degree}</p>
                        <p className="text-slate-500 text-[10px] mt-0.5">{edu.school}</p>
                        <p className="text-indigo-400 text-[9px] font-bold mt-0.5">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AestheticAF;
