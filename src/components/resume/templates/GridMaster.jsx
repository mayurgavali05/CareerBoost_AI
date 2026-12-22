import React from 'react';

const GridMaster = ({ data = {} }) => {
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
    <div className="bg-[#f3f4f6] w-[210mm] min-h-[297mm] mx-auto p-8 font-sans shadow-xl print:shadow-none flex flex-col justify-between" id="resume-content">
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Name Card */}
          <div className="col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <h1 className="text-4xl font-black text-slate-900 uppercase leading-none italic break-words">{fullName || 'Your Name'}</h1>
              {experience[0]?.position && (
                <p className="text-base text-blue-600 font-bold uppercase tracking-widest mt-3">{experience[0].position}</p>
              )}
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-blue-600 p-6 rounded-3xl shadow-sm text-white flex flex-col justify-center gap-2">
            <p className="text-[9px] font-black uppercase opacity-65 tracking-wider">Get in touch</p>
            <div className="text-[10px] space-y-1 font-medium leading-snug break-all">
              <p>{email}</p>
              <p>{phone}</p>
              <p>{location}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Experience Card */}
          <div className="col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
            <h2 className="text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-50 pb-2">Experience</h2>
            <div className="space-y-6">
              {experience.slice(0, 3).map((exp, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="text-[9px] font-mono text-blue-600 w-24 shrink-0 bg-blue-50/50 px-2 py-0.5 rounded border border-blue-100/50 text-center">{exp.duration}</span>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-900">{exp.position}</h3>
                    <p className="text-[10px] text-slate-400 font-medium mb-1.5">{exp.company}</p>
                    <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-line">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Skills Card */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col gap-6">
            {skillsArray.length > 0 && (
              <div>
                <h2 className="text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest border-b border-slate-50 pb-2">Skills</h2>
                <div className="flex flex-wrap gap-1.5">
                  {skillsArray.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-100 text-[#111827] text-[9px] font-bold rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {education.length > 0 && (
              <div>
                <h2 className="text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest border-b border-slate-50 pb-2">Academic</h2>
                <div className="space-y-3">
                  {education.map((edu, i) => (
                    <div key={i} className="text-[10px]">
                      <p className="font-bold text-slate-900 leading-tight">{edu.degree}</p>
                      <p className="text-slate-500 mt-0.5">{edu.school}</p>
                      <p className="text-blue-600 font-bold mt-0.5">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Projects & Summary */}
        <div className="grid grid-cols-3 gap-6">
          {summary && (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">About Me</h2>
              <p className="text-xs text-slate-600 leading-relaxed italic">"{summary}"</p>
            </div>
          )}

          {projects.length > 0 && (
            <div className="col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-50 pb-2">Key Projects</h2>
              <div className="grid grid-cols-2 gap-4">
                {projects.slice(0, 2).map((proj, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 truncate">{proj.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-1.5 leading-snug">{proj.description}</p>
                    </div>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[9px] text-blue-600 font-bold hover:underline mt-2 inline-block">
                        View Project
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default GridMaster;
