import React from 'react';

const DigitalNomad = ({ data = {} }) => {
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
    <div className="bg-white w-[210mm] min-h-[297mm] mx-auto p-12 font-sans text-slate-800 shadow-xl print:shadow-none flex flex-col justify-between" id="resume-content">
      <div>
        <header className="mb-10 flex justify-between items-start border-b border-slate-100 pb-6">
          <div>
            <h1 className="text-3xl tracking-wider uppercase font-bold text-teal-800">{fullName || 'Your Name'}</h1>
            {experience[0]?.position && (
              <p className="text-xs text-teal-600 uppercase tracking-widest font-semibold mt-1">{experience[0].position} | Remote</p>
            )}
          </div>
          <div className="text-right text-[10px] uppercase tracking-widest text-slate-400 space-y-1">
            <p>{location}</p>
            <p>{phone}</p>
            <p className="lowercase">{email}</p>
          </div>
        </header>

        <div className="space-y-8">
          {summary && (
            <section className="grid grid-cols-4 gap-6">
              <span className="text-[10px] uppercase tracking-widest font-black text-teal-600">Brief</span>
              <p className="col-span-3 text-xs leading-relaxed text-slate-650">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="grid grid-cols-4 gap-6">
              <span className="text-[10px] uppercase tracking-widest font-black text-teal-600">Experience</span>
              <div className="col-span-3 space-y-6">
                {experience.map((exp, i) => (
                  <div key={i} className="border-l-2 border-teal-50 pl-4 py-0.5">
                    <h3 className="text-xs font-bold uppercase text-slate-900">{exp.position}</h3>
                    <p className="text-[10px] text-slate-400 mb-2">{exp.company} — <span className="text-teal-600">{exp.duration}</span></p>
                    <p className="text-xs text-slate-500 whitespace-pre-line leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="grid grid-cols-4 gap-6">
              <span className="text-[10px] uppercase tracking-widest font-black text-teal-600">Workspaces</span>
              <div className="col-span-3 grid grid-cols-2 gap-4">
                {projects.map((proj, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">{proj.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{proj.description}</p>
                    </div>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[9px] text-teal-600 font-bold hover:underline mt-2 inline-block">
                        View Repository
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="grid grid-cols-4 gap-6 pt-4 border-t border-slate-100">
            <span className="text-[10px] uppercase tracking-widest font-black text-teal-600">Stack & Info</span>
            <div className="col-span-3 grid grid-cols-2 gap-8">
              {skillsArray.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-400 mb-2">Capabilities</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsArray.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-teal-50/50 text-teal-800 text-[9px] font-bold rounded border border-teal-100">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {education.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-400 mb-2">Qualifications</h4>
                  {education.map((edu, i) => (
                    <div key={i} className="mb-2 last:mb-0 text-[10px]">
                      <p className="font-bold text-slate-800 leading-tight">{edu.degree}</p>
                      <p className="text-slate-500 italic mt-0.5">{edu.school} — {edu.year}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalNomad;
