import React from 'react';

const TechStackPro = ({ data = {} }) => {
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

  const firstName = fullName.split(' ')[0] || 'User';

  return (
    <div className="bg-[#0f172a] w-[210mm] min-h-[297mm] mx-auto flex font-mono text-slate-300 shadow-xl print:shadow-none" id="resume-content">
      {/* Sidebar - Skill Stats */}
      <div className="w-1/3 bg-[#020617] p-6 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="mb-8 text-center">
              <div className="w-20 h-20 bg-indigo-600 rounded-xl mx-auto mb-4 flex items-center justify-center text-3xl text-white font-black uppercase">
                  {firstName.charAt(0)}
              </div>
              <h2 className="text-white text-sm font-bold truncate">{fullName || "Your Name"}</h2>
              {experience[0]?.position && (
                <p className="text-indigo-400 text-[9px] uppercase tracking-wider mt-1 truncate">{experience[0].position}</p>
              )}
          </div>

          <div className="space-y-6">
              <div>
                  <h3 className="text-[9px] text-slate-500 uppercase tracking-tighter mb-2.5 font-bold">Contact.json</h3>
                  <div className="text-[9px] space-y-1.5 leading-snug">
                      <p><span className="text-indigo-400">"email":</span> <span className="break-all">"{email}"</span></p>
                      {phone && <p><span className="text-indigo-400">"phone":</span> "{phone}"</p>}
                      {location && <p><span className="text-indigo-400">"loc":</span> "{location}"</p>}
                  </div>
              </div>

              {skillsArray.length > 0 && (
                <div>
                    <h3 className="text-[9px] text-slate-500 uppercase tracking-tighter mb-2.5 font-bold">Skills.exe</h3>
                    <div className="flex flex-wrap gap-1.5">
                        {skillsArray.map((s, i) => (
                            <span key={i} className="text-[8px] px-2 py-0.5 bg-slate-800 text-indigo-300 rounded border border-indigo-500/20">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
              )}
          </div>
        </div>

        {education.length > 0 && (
          <div className="mt-6 border-t border-slate-800 pt-6">
              <h3 className="text-[9px] text-slate-500 uppercase tracking-tighter mb-3 font-bold">Education.log</h3>
              <div className="space-y-3">
                  {education.map((edu, i) => (
                    <div key={i} className="text-[9px]">
                      <p className="font-bold text-white leading-tight">{edu.degree}</p>
                      <p className="text-slate-400 text-[8px] mt-0.5">{edu.school}</p>
                      <p className="text-indigo-400 text-[8px] mt-0.5">{edu.year}</p>
                    </div>
                  ))}
              </div>
          </div>
        )}
      </div>

      {/* Main Terminal Area */}
      <div className="flex-grow p-8 bg-[#0f172a] flex flex-col justify-between">
        <div>
          {summary && (
            <section className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0"></span>
                  <span className="ml-1.5 text-[9px] text-slate-500">~/summary - cat</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0"></span>
                    <span className="text-[9px] text-slate-500">~/experience - bash</span>
                </div>
                
                <div className="space-y-5">
                    {experience.map((exp, i) => (
                        <div key={i} className="relative pl-5 border-l border-indigo-500/20">
                            <span className="absolute left-[-4px] top-0 text-indigo-500 text-xs font-bold">{">"}</span>
                            <h4 className="text-indigo-400 font-bold text-xs leading-snug">{exp.position}</h4>
                            <p className="text-white text-[10px] mt-0.5">{exp.company} | <span className="text-slate-400">{exp.duration}</span></p>
                            <p className="mt-2 text-xs text-slate-400 leading-relaxed whitespace-pre-line">{exp.description}</p>
                        </div>
                    ))}
                </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-indigo-500 font-bold text-xs">#</span>
                    <h3 className="text-white text-xs font-bold uppercase tracking-wider">Featured_Projects</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                    {projects.map((p, i) => (
                        <div key={i} className="p-3 bg-slate-800/40 rounded border border-slate-700/50">
                            <div className="flex justify-between items-center">
                              <h4 className="text-indigo-300 text-xs font-bold">{p.name}</h4>
                              {p.link && (
                                <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[9px] text-indigo-400 font-bold hover:underline shrink-0 ml-2">
                                  [live]
                                </a>
                              )}
                            </div>
                            <p className="text-[10px] mt-1.5 leading-relaxed opacity-75">{p.description}</p>
                        </div>
                    ))}
                </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechStackPro;
