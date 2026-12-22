import React from 'react';

const MinimalistKing = ({ data = {} }) => {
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
    <div className="bg-white w-[210mm] min-h-[297mm] mx-auto py-16 px-20 font-light text-slate-800 shadow-xl print:shadow-none flex flex-col justify-between" id="resume-content">
      <div>
        <header className="mb-14">
          <h1 className="text-3xl tracking-[0.2em] uppercase font-extralight mb-4 text-slate-900">{fullName || 'Your Name'}</h1>
          <div className="h-px bg-slate-200 w-full mb-4" />
          <div className="flex flex-wrap justify-between text-[9px] uppercase tracking-widest text-slate-400">
            <span>{location}</span>
            <span>{phone}</span>
            <span>{email}</span>
          </div>
        </header>

        <div className="space-y-12">
          {summary && (
            <section className="flex gap-16">
              <span className="w-20 text-[9px] uppercase tracking-widest font-bold text-slate-350 shrink-0">About</span>
              <p className="flex-grow text-xs leading-loose italic text-slate-650">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="flex gap-16">
              <span className="w-20 text-[9px] uppercase tracking-widest font-bold text-slate-350 shrink-0">Experience</span>
              <div className="flex-grow space-y-8">
                {experience.map((exp, i) => (
                  <div key={i}>
                    <h3 className="text-xs font-bold uppercase mb-1 text-slate-900">{exp.position}</h3>
                    <p className="text-[10px] text-slate-400 mb-2.5">{exp.company} — {exp.duration}</p>
                    <p className="text-xs leading-relaxed text-slate-500 whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="flex gap-16">
              <span className="w-20 text-[9px] uppercase tracking-widest font-bold text-slate-350 shrink-0">Projects</span>
              <div className="flex-grow space-y-6">
                {projects.map((proj, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="text-xs font-bold uppercase text-slate-800">{proj.name}</h4>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[9px] uppercase text-slate-400 hover:text-slate-800 tracking-wider">
                          [Link]
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(skillsArray.length > 0 || education.length > 0) && (
            <section className="flex gap-16 pt-4 border-t border-slate-100">
              <span className="w-20 text-[9px] uppercase tracking-widest font-bold text-slate-350 shrink-0">Details</span>
              <div className="flex-grow grid grid-cols-2 gap-8">
                {skillsArray.length > 0 && (
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 mb-2.5 tracking-wider">Expertise</h4>
                    <div className="grid grid-cols-1 gap-1 text-xs text-slate-650 font-normal">
                      {skillsArray.map((s, i) => <span key={i}>• {s}</span>)}
                    </div>
                  </div>
                )}

                {education.length > 0 && (
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 mb-2.5 tracking-wider">Education</h4>
                    <div className="space-y-3">
                      {education.map((edu, i) => (
                        <div key={i} className="text-xs text-slate-650 font-normal">
                          <p className="font-semibold text-slate-800">{edu.degree}</p>
                          <p className="text-[10px] text-slate-500 italic mt-0.5">{edu.school} ({edu.year})</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
export default MinimalistKing;
