import React from 'react';
import { Plus, Trash2, User, Mail, Phone, MapPin, Briefcase, GraduationCap, Code, Award, Target, BarChart } from 'lucide-react';

const ResumeForm = ({ data, onChange, onListChange, addListItem, removeListItem }) => {
    const sectionTitle = (title, icon) => (
        <div className="flex items-center space-x-2 text-[#0F172A] mb-6 border-b border-gray-100 pb-2">
            {icon}
            <h3 className="text-sm font-black uppercase tracking-widest">{title}</h3>
        </div>
    );

    const inputClass = "w-full px-4 py-3 bg-[#FFFFFF] border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316] outline-none transition-all text-sm font-medium text-[#111827] placeholder:text-gray-300";
    const labelClass = "block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2";

    return (
        <div className="space-y-10 pb-10">
            {/* Personal Info */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                {sectionTitle("Identity", <User className="w-4 h-4 text-[#F97316]" />)}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className={labelClass}>Full Name</label>
                        <input
                            type="text" className={inputClass} placeholder="Enter your full name"
                            value={data.fullName} onChange={(e) => onChange('fullName', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-300" />
                            <input
                                type="email" className={`${inputClass} pl-10`} placeholder="email@example.com"
                                value={data.email} onChange={(e) => onChange('email', e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3.5 w-4 h-4 text-gray-300" />
                            <input
                                type="text" className={`${inputClass} pl-10`} placeholder="+1 234 567 890"
                                value={data.phone} onChange={(e) => onChange('phone', e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <label className={labelClass}>Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-gray-300" />
                            <input
                                type="text" className={`${inputClass} pl-10`} placeholder="City, Country"
                                value={data.location} onChange={(e) => onChange('location', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Summary */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-[#111827]">
                {sectionTitle("Professional Narrative", <Briefcase className="w-4 h-4 text-[#F97316]" />)}
                <label className={labelClass}>Executive Summary</label>
                <textarea
                    className={`${inputClass} h-32 resize-none leading-relaxed`}
                    placeholder="Summarize your professional value proposition..."
                    value={data.summary} onChange={(e) => onChange('summary', e.target.value)}
                />
            </section>

            {/* Skills */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-[#111827]">
                {sectionTitle("Core Competencies", <Code className="w-4 h-4 text-[#F97316]" />)}
                <label className={labelClass}>Technical & Soft Skills</label>
                <textarea
                    className={`${inputClass} h-24 resize-none`}
                    placeholder="React, Node.js, Project Management, Agile..."
                    value={data.skills} onChange={(e) => onChange('skills', e.target.value)}
                />
            </section>

            {/* Experience */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-[#111827]">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-2">
                    <div className="flex items-center space-x-2">
                        <Briefcase className="w-4 h-4 text-[#F97316]" />
                        <h3 className="text-sm font-black uppercase tracking-widest">Professional History</h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => addListItem('experience', { company: '', position: '', duration: '', description: '' })}
                        className="flex items-center text-[10px] font-black text-[#F97316] uppercase tracking-widest hover:bg-[#F97316] hover:text-white px-3 py-1.5 rounded-lg transition-all border border-[#F97316]/20"
                    >
                        <Plus className="w-3 h-3 mr-1" /> Add Experience
                    </button>
                </div>

                <div className="space-y-6">
                    {data.experience && data.experience.map((exp, index) => (
                        <div key={index} className="relative p-6 bg-gray-50/50 rounded-xl border border-gray-100 group">
                            <button
                                type="button"
                                onClick={() => removeListItem('experience', index)}
                                className="absolute -top-3 -right-3 p-2 bg-white text-gray-300 hover:text-red-500 rounded-full shadow-lg border border-gray-50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelClass}>Organization</label>
                                    <input
                                        type="text" className={inputClass} placeholder="Company Name"
                                        value={exp.company} onChange={(e) => onListChange('experience', index, 'company', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Role</label>
                                    <input
                                        type="text" className={inputClass} placeholder="Job Title"
                                        value={exp.position} onChange={(e) => onListChange('experience', index, 'position', e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}>Duration</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. Jan 2020 - Present"
                                        value={exp.duration} onChange={(e) => onListChange('experience', index, 'duration', e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}>Key Responsibilities</label>
                                    <textarea
                                        className={`${inputClass} h-28 resize-none leading-relaxed`}
                                        placeholder="Describe your achievements..."
                                        value={exp.description} onChange={(e) => onListChange('experience', index, 'description', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-[#111827]">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-2">
                    <div className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-[#F97316]" />
                        <h3 className="text-sm font-black uppercase tracking-widest">Key Projects</h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => addListItem('projects', { name: '', description: '', link: '' })}
                        className="flex items-center text-[10px] font-black text-[#F97316] uppercase tracking-widest hover:bg-[#F97316] hover:text-white px-3 py-1.5 rounded-lg transition-all border border-[#F97316]/20"
                    >
                        <Plus className="w-3 h-3 mr-1" /> Add Project
                    </button>
                </div>
                <div className="space-y-6">
                    {data.projects && data.projects.map((proj, index) => (
                        <div key={index} className="relative p-6 bg-gray-50/50 rounded-xl border border-gray-100 group">
                            <button
                                type="button"
                                onClick={() => removeListItem('projects', index)}
                                className="absolute -top-3 -right-3 p-2 bg-white text-gray-300 hover:text-red-500 rounded-full shadow-lg border border-gray-50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className={labelClass}>Project Name</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. E-commerce Platform"
                                        value={proj.name} onChange={(e) => onListChange('projects', index, 'name', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Link (Optional)</label>
                                    <input
                                        type="text" className={inputClass} placeholder="GitHub or Live URL"
                                        value={proj.link} onChange={(e) => onListChange('projects', index, 'link', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Description</label>
                                    <textarea
                                        className={`${inputClass} h-24 resize-none`}
                                        placeholder="Describe the technical stack and your role..."
                                        value={proj.description} onChange={(e) => onListChange('projects', index, 'description', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Education */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-[#111827]">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-2">
                    <div className="flex items-center space-x-2">
                        <GraduationCap className="w-4 h-4 text-[#F97316]" />
                        <h3 className="text-sm font-black uppercase tracking-widest">Education</h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => addListItem('education', { school: '', degree: '', year: '' })}
                        className="flex items-center text-[10px] font-black text-[#F97316] uppercase tracking-widest hover:bg-[#F97316] hover:text-white px-3 py-1.5 rounded-lg transition-all border border-[#F97316]/20"
                    >
                        <Plus className="w-3 h-3 mr-1" /> Add Education
                    </button>
                </div>
                <div className="space-y-6">
                    {data.education && data.education.map((edu, index) => (
                        <div key={index} className="relative p-6 bg-gray-50/50 rounded-xl border border-gray-100 group">
                            <button
                                type="button"
                                onClick={() => removeListItem('education', index)}
                                className="absolute -top-3 -right-3 p-2 bg-white text-gray-300 hover:text-red-500 rounded-full shadow-lg border border-gray-50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelClass}>School Name</label>
                                    <input
                                        type="text" className={inputClass} placeholder="University Name"
                                        value={edu.school} onChange={(e) => onListChange('education', index, 'school', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Degree</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. B.Tech"
                                        value={edu.degree} onChange={(e) => onListChange('education', index, 'degree', e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}>Completion Year</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. 2022"
                                        value={edu.year} onChange={(e) => onListChange('education', index, 'year', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* NEW: Certifications Section */}
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-[#111827]">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-2">
                    <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-[#F97316]" />
                        <h3 className="text-sm font-black uppercase tracking-widest">Certifications</h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => addListItem('certifications', { name: '', issuer: '', year: '' })}
                        className="flex items-center text-[10px] font-black text-[#F97316] uppercase tracking-widest hover:bg-[#F97316] hover:text-white px-3 py-1.5 rounded-lg transition-all border border-[#F97316]/20"
                    >
                        <Plus className="w-3 h-3 mr-1" /> Add Certificate
                    </button>
                </div>
                <div className="space-y-6">
                    {data.certifications && data.certifications.map((cert, index) => (
                        <div key={index} className="relative p-6 bg-gray-50/50 rounded-xl border border-gray-100 group">
                            <button
                                type="button"
                                onClick={() => removeListItem('certifications', index)}
                                className="absolute -top-3 -right-3 p-2 bg-white text-gray-300 hover:text-red-500 rounded-full shadow-lg border border-gray-50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelClass}>Certification Name</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. AWS Solutions Architect"
                                        value={cert.name} onChange={(e) => onListChange('certifications', index, 'name', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Issuing Body</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. Amazon Web Services"
                                        value={cert.issuer} onChange={(e) => onListChange('certifications', index, 'issuer', e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}>Year</label>
                                    <input
                                        type="text" className={inputClass} placeholder="e.g. 2023"
                                        value={cert.year} onChange={(e) => onListChange('certifications', index, 'year', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default ResumeForm;
