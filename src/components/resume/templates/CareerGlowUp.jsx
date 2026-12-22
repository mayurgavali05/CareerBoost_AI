import React from 'react';

const CareerGlowUp = ({ data = {} }) => {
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
    <div className="bg-white w-[210mm] min-h-[297mm] mx-auto shadow-2xl print:shadow-none font-sans overflow-hidden text-slate-800 flex flex-col justify-between" id="resume-content">
      <div>
        <div className="h-4 bg-gradient-to-r from-orange-500 via-yellow-400 to-pink-500" />
        <div className="p-10">
          <header className="flex justify-between items-end mb-10 border-b border-slate-100 pb-8">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic break-words">{fullName || 'Your Name'}</h1>
              {experience[0]?.position && (
                <p className="text-base font-bold text-orange-500 uppercase tracking-widest mt-1">{experience[0].position}</p>
              )}
            </div>
            <div className="text-right text-xs font-medium text-slate-500 space-y-1">
              <p>{email}</p>
              <p>{phone}</p>
              <p className="text-slate-900">{location}</p>
            </div>
          </header>

          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2 space-y-8">
              {summary && (
                <section>
                  <h2 className="text-base font-black text-slate-900 mb-3 underline decoration-yellow-400 decoration-4 underline-offset-8">My Story</h2>
                  <p className="text-xs leading-relaxed text-slate-600">{summary}</p>
                </section>
              )}

              {experience.length > 0 && (
                <section>
                  <h2 className="text-base font-black text-slate-900 mb-4 underline decoration-orange-500 decoration-4 underline-offset-8">The Journey</h2>
                  <div className="space-y-6">
                    {experience.map((exp, i) => (
                      <div key={i} className="group">
                        <div className="flex justify-between font-bold text-xs text-slate-800">
                          <h3>{exp.position}</h3>
                          <span className="text-orange-500 text-[10px]">{exp.duration}</span>
                        </div>
                        <p className="text-slate-400 uppercase text-[9px] font-black mb-2">{exp.company}</p>
                        <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line pl-2 border-l border-orange-100">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {projects.length > 0 && (
                <section>
                  <h2 className="text-base font-black text-slate-900 mb-4 underline decoration-pink-500 decoration-4 underline-offset-8">Creations</h2>
                  <div className="space-y-4">
                    {projects.map((proj, i) => (
                      <div key={i} className="group">
                        <div className="flex justify-between font-bold text-xs text-slate-800">
                          <h3>{proj.name}</h3>
                          {proj.link && (
                            <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-pink-500 text-[10px] font-bold hover:underline">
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
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <h2 className="text-sm font-black text-slate-900 mb-4 tracking-wider uppercase">Superpowers</h2>
                  <div className="flex flex-col gap-2.5">
                    {skillsArray.map((s, i) => (
                      <div key={i} className="flex justify-between items-center bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-100">
                        <span className="text-[10px] font-bold text-slate-700">{s}</span>
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {education.length > 0 && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <h2 className="text-sm font-black text-slate-900 mb-4 tracking-wider uppercase">Roots</h2>
                  <div className="space-y-3">
                    {education.map((edu, i) => (
                      <div key={i} className="text-xs">
                        <p className="font-bold text-slate-800 leading-tight">{edu.degree}</p>
                        <p className="text-slate-500 text-[10px] mt-0.5">{edu.school}</p>
                        <p className="text-orange-500 text-[9px] font-bold mt-0.5">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {certifications.length > 0 && certifications[0]?.name && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <h2 className="text-sm font-black text-slate-900 mb-4 tracking-wider uppercase">Badges</h2>
                  <div className="space-y-2.5">
                    {certifications.map((cert, i) => (
                      <div key={i} className="text-[10px] text-slate-700 bg-white p-2 rounded-lg border border-slate-150">
                        <span className="font-bold text-slate-900 block leading-tight">{cert.name}</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">{cert.issuer} ({cert.year})</span>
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
export default CareerGlowUp;
