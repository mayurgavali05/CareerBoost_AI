import React from 'react';

const ModernMuse = ({ data = {} }) => {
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
    <div className="bg-[#FCFCFA] w-[210mm] min-h-[297mm] mx-auto p-14 font-serif text-[#1a1a1a] shadow-xl print:shadow-none flex flex-col justify-between" id="resume-content">
      <div>
        <header className="text-center mb-10">
          <h1 className="text-4xl font-light tracking-wide mb-3 italic leading-tight text-slate-900">
            {fullName || "Full Name"}
          </h1>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.25em] font-sans text-slate-400">
            {phone && <span>{phone}</span>}
            {phone && email && <span>•</span>}
            {email && <span className="break-all">{email}</span>}
            {email && location && <span>•</span>}
            {location && <span>{location}</span>}
          </div>
        </header>

        <div className="max-w-2xl mx-auto space-y-10">
          {summary && (
            <section>
              <p className="text-sm leading-relaxed text-slate-700 text-center italic px-6 font-sans opacity-95">
                "{summary}"
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h2 className="font-sans text-[10px] uppercase tracking-[0.35em] text-slate-400 mb-6 text-center">Professional Journey</h2>
              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <div key={i} className="text-center">
                    <h3 className="text-lg text-slate-800 font-medium mb-1">{exp.position}</h3>
                    <p className="font-sans text-[9px] uppercase tracking-widest text-slate-500 mb-2.5">
                      {exp.company} <span className="mx-2 text-slate-300">/</span> {exp.duration}
                    </p>
                    <div className="text-xs text-slate-600 leading-relaxed font-sans max-w-lg mx-auto whitespace-pre-line">
                      {exp.description}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="border-t border-slate-100 pt-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.35em] text-slate-400 mb-6 text-center">Featured Projects</h2>
              <div className="space-y-6">
                {projects.map((proj, i) => (
                  <div key={i} className="text-center max-w-lg mx-auto">
                    <div className="flex justify-center items-center gap-2">
                      <h4 className="text-sm font-semibold text-slate-800">{proj.name}</h4>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="font-sans text-[9px] uppercase text-slate-400 hover:text-slate-800 tracking-wider">
                          [Link]
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 font-sans leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section className="border-t border-slate-100 pt-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.35em] text-slate-400 mb-6 text-center">Education</h2>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="text-center">
                    <h3 className="text-xs font-bold font-sans uppercase tracking-wider text-slate-700">{edu.degree}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{edu.school} — <span className="italic">{edu.year}</span></p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skillsArray.length > 0 && (
            <section className="border-t border-slate-100 pt-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.35em] text-slate-400 mb-6 text-center">Expertise</h2>
              <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 font-sans text-[10px] uppercase tracking-widest text-slate-600">
                {skillsArray.map((skill, i) => (
                  <span key={i} className="bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernMuse;
