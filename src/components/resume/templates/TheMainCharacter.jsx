import React from 'react';

/**
 * "THE MAIN CHARACTER" Template
 * Style: Bold, Modern, High-Contrast Sidebar
 * Target: Gen Z / Professionals looking for a strong "Brand" presence.
 */
const TheMainCharacter = ({ data = {} }) => {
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
  const firstName = nameParts[0] || 'Your';
  const lastName = nameParts.slice(1).join(' ') || 'Name';

  return (
    <div className="bg-white w-[210mm] min-h-[297mm] mx-auto shadow-lg flex print:shadow-none print:m-0 text-[#111827]" id="resume-content">
      {/* SIDEBAR (35% Width) */}
      <aside className="w-[70mm] bg-slate-900 text-white p-8 flex flex-col gap-8 print:bg-slate-900 print:text-white shrink-0">
        
        {/* Profile Photo Icon/Placeholder */}
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full border-4 border-orange-500 overflow-hidden bg-slate-800 mb-4 flex items-center justify-center">
             <div className="w-full h-full flex items-center justify-center text-4xl font-black uppercase text-orange-500">
               {firstName.charAt(0)}
             </div>
          </div>
          <h2 className="text-orange-500 font-bold tracking-widest uppercase text-xs">Contact</h2>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 text-xs font-light">
          <p className="flex flex-col">
            <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider mb-0.5">Phone</span>
            <span className="text-slate-200">{phone || "+123 456 7890"}</span>
          </p>
          <p className="flex flex-col">
            <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider mb-0.5">Email</span>
            <span className="break-all text-slate-200">{email || "hello@reallygreatsite.com"}</span>
          </p>
          <p className="flex flex-col">
            <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider mb-0.5">Location</span>
            <span className="text-slate-200">{location || "City, Country"}</span>
          </p>
        </div>

        {/* Skills Section */}
        {skillsArray.length > 0 && (
          <div>
            <h2 className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-4 border-b border-slate-700 pb-1">Skills</h2>
            <ul className="space-y-2">
              {skillsArray.map((skill, index) => (
                <li key={index} className="text-xs text-slate-200 font-light flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Education Section in Sidebar */}
        {education.length > 0 && (
          <div>
            <h2 className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-4 border-b border-slate-700 pb-1">Education</h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index} className="text-xs">
                  <p className="font-bold text-white leading-snug">{edu.degree}</p>
                  <p className="text-slate-300 text-[11px] mt-0.5">{edu.school}</p>
                  <p className="text-slate-400 text-[9px] mt-0.5">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* MAIN CONTENT (65% Width) */}
      <main className="flex-1 p-10 bg-white flex flex-col justify-between">
        <div>
          {/* Header Name & Role */}
          <header className="mb-8">
            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-2 break-words">
              {firstName} <br/>
              <span className="text-orange-600">{lastName}</span>
            </h1>
            {experience[0]?.position && (
              <p className="text-lg font-medium text-slate-500 tracking-widest uppercase mt-1">
                {experience[0].position}
              </p>
            )}
          </header>

          {/* Profile/Summary */}
          {summary && (
            <section className="mb-8">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-slate-900"></span> Profile
              </h2>
              <p className="text-slate-700 text-xs leading-relaxed whitespace-pre-line">
                {summary}
              </p>
            </section>
          )}

          {/* Work Experience */}
          {experience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-5 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-slate-900"></span> Experience
              </h2>
              <div className="space-y-5">
                {experience.map((exp, index) => (
                  <div key={index} className="relative pl-4 border-l-2 border-slate-100">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-white border-2 border-orange-500 rounded-full"></div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-slate-900 text-xs uppercase">{exp.position}</h3>
                      <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded shrink-0 ml-2">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-orange-600 font-bold text-[10px] uppercase mb-2">{exp.company}</p>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line pl-2 border-l border-slate-100">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-5 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-slate-900"></span> Key Projects
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {projects.map((proj, index) => (
                  <div key={index} className="p-4 bg-slate-50 rounded-xl border-l-4 border-orange-500">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-slate-900 uppercase text-xs">{proj.name}</h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[10px] text-orange-600 font-bold hover:underline shrink-0 ml-2">
                          Project Link
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && certifications[0]?.name && (
            <section className="mb-4">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-slate-900"></span> Certifications
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="font-bold text-slate-900 block">{cert.name}</span>
                    {cert.issuer && <span className="text-[10px] text-slate-500 mt-0.5 block">{cert.issuer} ({cert.year})</span>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default TheMainCharacter;
