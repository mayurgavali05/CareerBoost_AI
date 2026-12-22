import React from 'react';

const TheHustle = ({ data = {} }) => {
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

  const nameParts = fullName.split(' ');
  const lastName = nameParts.slice(1).join(' ') || nameParts[0] || 'NAME';

  return (
    <div className="bg-white w-[210mm] min-h-[297mm] mx-auto p-8 font-sans text-slate-900 shadow-xl print:shadow-none flex flex-col justify-between" id="resume-content">
      <div className="border-[10px] border-slate-900 p-8 h-full">
        <header className="text-center mb-8 border-b-2 border-slate-900 pb-8">
          <h1 className="text-5xl font-black uppercase tracking-tighter mb-2 break-all">{lastName}</h1>
          {experience[0]?.position && (
            <p className="text-xl font-light tracking-[0.4em] text-slate-500 uppercase">{experience[0].position}</p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-6 font-bold text-[9px] uppercase tracking-wider text-slate-700">
            <span>{phone}</span>
            <span>{email}</span>
            <span>{location}</span>
          </div>
        </header>

        <div className="space-y-8">
          {summary && (
            <section className="grid grid-cols-4 gap-6">
              <h2 className="text-xs font-black uppercase tracking-widest border-r-2 border-slate-900 pr-4">Summary</h2>
              <p className="col-span-3 text-xs leading-relaxed font-medium text-slate-700">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="grid grid-cols-4 gap-6">
              <h2 className="text-xs font-black uppercase tracking-widest border-r-2 border-slate-900 pr-4">Achievements</h2>
              <div className="col-span-3 space-y-6">
                {experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-sm font-black uppercase text-slate-800">{exp.position}</h3>
                      <span className="font-mono text-[10px] bg-slate-100 px-2 py-0.5 rounded">{exp.duration}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-400 mb-2 uppercase italic">{exp.company}</p>
                    <p className="text-xs text-slate-650 leading-relaxed whitespace-pre-line pl-2 border-l border-slate-200">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="grid grid-cols-4 gap-6">
              <h2 className="text-xs font-black uppercase tracking-widest border-r-2 border-slate-900 pr-4">Featured Work</h2>
              <div className="col-span-3 grid grid-cols-2 gap-4">
                {projects.slice(0, 2).map((p, idx) => (
                  <div key={idx} className="bg-slate-900 text-white p-4 rounded-lg flex flex-col justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase opacity-60 mb-1">Project {idx + 1}</p>
                      <h4 className="text-xs font-bold text-white uppercase truncate">{p.name}</h4>
                      <p className="text-[11px] leading-relaxed mt-1.5 opacity-90">{p.description}</p>
                    </div>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-[9px] font-bold uppercase text-amber-400 hover:underline mt-2 self-start">
                        Link
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="grid grid-cols-4 gap-6 pt-4 border-t border-slate-200">
            <h2 className="text-xs font-black uppercase tracking-widest border-r-2 border-slate-900 pr-4">Qualifications</h2>
            <div className="col-span-3 grid grid-cols-2 gap-6">
              {skillsArray.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-400 mb-2">Competencies</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skillsArray.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[9px] font-bold rounded">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {education.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-black uppercase text-slate-400 mb-2">Education</h4>
                  {education.map((edu, i) => (
                    <div key={i} className="mb-2 last:mb-0 text-[10px]">
                      <p className="font-bold text-slate-900 leading-tight">{edu.degree}</p>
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
export default TheHustle;
