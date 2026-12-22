import React, { useState, useEffect } from 'react';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';
import useLocalStorage from '../../hooks/useLocalStorage';
import { getAtsScore, optimizeResumeContent } from '../../services/aiService';
import {
    Download, Save, Layout, FileText, Zap,
    ChevronDown, Target, Sparkles, Loader2, BarChart
} from 'lucide-react';

const ResumeBuilder = () => {
    const [resumeData, setResumeData] = useLocalStorage('careerboost-resume-v2', {
        fullName: 'Mayur Gavali',
        email: 'mayurgavali0512@gmail.com',
        phone: '9370369090',
        location: 'Pune',
        summary: 'Full Stack Developer with 3+ years of experience building ERP platforms and e-commerce systems from backend data layer through to customer-facing interface. Experienced in architecting complete data flows — ERP business logic, REST API sync pipelines, and React.js frontends — with working knowledge of cloud deployment, database optimization, and multi-platform API integration. Comfortable taking full ownership of a feature vertical: from MySQL schema design and Node.js API development through React.js UI delivery and AWS production deployment.',
        skills: 'Node.js, Express.js, React.js, JavaScript (ES6+), PHP (MVC), HTML5, CSS3, ERP Systems, E-commerce Platforms, Inventory Management, Stock Systems, Product Catalog Sync, Excel Import, REST API Design, Microservices, JWT, OAuth 2.0, Shopify API, WooCommerce API, OpenCart API, Razorpay, Google Maps API, MySQL, MongoDB, AWS RDS, Schema Design, Indexing, Query Optimization, AWS EC2, S3, RDS, Nginx, PM2, Git, GitHub, Postman, Hostinger, TailwindCSS, Bootstrap',
        experience: [
            {
                company: 'Omunim Software',
                position: 'Full Stack Developer',
                duration: 'Jan 2026 – Present',
                description: '- Delivered full stack development of OmunimMatrix — a Jewelry ERP system — taking ownership of backend API design, MySQL data modeling, frontend architecture, and ERP-to-e-commerce integration layer\n- Engineered ERP-to-E-commerce data sync pipeline that propagates stock levels, product catalog updates, and pricing changes from the ERP backend to the e-commerce storefront via REST API — ensuring zero data duplication and real-time consistency\n- Built and owned the Stock Panel module end-to-end, covering multi-variant jewelry product management (metal type, weight, purity, design), inventory lifecycle tracking, and stock status workflows\n- Developed e-commerce frontend independently from scratch, consuming ERP APIs to display live product catalog, inventory availability, and pricing — aligning every storefront view with real-time ERP state\n- Implemented Excel import pipeline for bulk data onboarding, enabling clients to upload large product and business datasets with structured validation, error feedback, and optimized batch MySQL writes\n- Delivered JWT authentication with RBAC across all ERP and e-commerce APIs, supporting multi-role access patterns for admin, manager, and vendor users'
            },
            {
                company: 'Deinertech Solution Pvt. Ltd.',
                position: 'Software Engineer',
                duration: 'Aug 2025 – Oct 2025',
                description: '- Developed full stack features spanning Node.js REST API backend and React.js frontend, supporting multiple client-facing business modules\n- Architected microservice-based backend enabling modular feature deployment, independent service scaling, and decoupled system design\n- Integrated payment gateway and Google Maps API with complete request validation, error handling, and production-tested edge case management\n- Improved system performance by 40% backend and 20% frontend through query optimization, code refactoring, and React component load optimization'
            },
            {
                company: 'Textronics Design Systems Pvt. Ltd.',
                position: 'Junior Software Developer',
                duration: 'May 2023 – Jul 2025',
                description: '- Delivered full stack Virtual Try-On platform — TensorFlow image pipeline backend, Node.js API layer, and React.js frontend — deployed on AWS serving active e-commerce users\n- Built cross-platform e-commerce integration layer connecting Shopify, WooCommerce, and OpenCart through a unified Node.js API — enabling consistent product sync and order management across all three platforms\n- Reduced frontend load time by 20% through React component optimization, lazy loading, code splitting, and static asset compression\n- Achieved 50% MySQL query performance improvement through schema redesign, indexing strategy, and query plan optimization for high-volume product data\n- Automated vendor data workflows replacing manual spreadsheet processes with an Excel import/export pipeline integrated into the full stack application'
            }
        ],
        projects: [
            {
                name: 'OmunimMatrix – Jewelry ERP & E-commerce',
                description: 'End-to-end full stack delivery of a Jewelry ERP platform with modular backend, REST API sync to e-commerce, React.js customer storefront, Excel bulk import, and JWT-secured multi-role authentication.',
                link: ''
            },
            {
                name: 'Virtual Try-On E-commerce Platform',
                description: 'Full stack AR try-on platform integrating TensorFlow image processing, unified multi-platform e-commerce API layer, and React.js product catalog interface.',
                link: ''
            },
            {
                name: 'Design Archive – 3D Catalog System',
                description: 'MERN stack product catalog with 3D texture mapping, fast search capabilities, design catalog management, and Node.js + MongoDB backend API layer.',
                link: ''
            },
            {
                name: 'Tailor-i Vendor Dashboard',
                description: 'Full stack vendor management portal with automated data migration, Excel-based import/export pipelines, image compression, and optimized batch data processing.',
                link: ''
            }
        ],
        education: [
            {
                school: 'Savitribai Phule Pune University',
                degree: 'Master of Computer Science (MCS)',
                year: '2022 – 2024'
            }
        ],
        certifications: [
            {
                name: 'IIT Bombay – Project Training: Java and Web Technologies',
                issuer: 'IIT Bombay',
                year: '2022'
            },
            {
                name: 'Software Development Internship – Test Yantra Solutions',
                issuer: 'Test Yantra Software Solutions Pvt. Ltd.',
                year: '2023'
            }
        ]
    });

    const [templateId, setTemplateId] = useState('experienced');
    const [atsScore, setAtsScore] = useState(null);
    const [isCalculating, setIsCalculating] = useState(false);
    const [isOptimizing, setIsOptimizing] = useState(false);

    const templates = [
        { id: 'fresher', name: 'Fresher' },
        { id: 'experienced', name: 'Experienced' },
        { id: 'software-engineer', name: 'Software Engineer' },
        { id: 'backend-node', name: 'Backend / Node.js' },
        { id: 'manager-lead', name: 'Manager / Lead' },
        { id: 'main-character', name: 'The Main Character (Bold & Confident)' },
        { id: 'blueprint', name: 'The Blueprint (Structured & Technical)' },
        { id: 'modern-muse', name: 'Modern Muse (Minimalist & Elegant)' },
        { id: 'tech-stack-pro', name: 'Tech Stack Pro (Mono & Dev-Core)' },
        { id: 'career-glow-up', name: 'Career Glow-Up (Vibrant Gradient)' },
        { id: 'digital-nomad', name: 'Digital Nomad (Compact & Modern)' },
        { id: 'the-hustle', name: 'The Hustle (Impact Results)' },
        { id: 'minimalist-king', name: 'Minimalist King (Whitespace & Law)' },
        { id: 'the-alpha', name: 'The Alpha (Black & Gold Leadership)' },
        { id: 'aesthetic-af', name: 'Aesthetic AF (Lavender & Soft Gray)' },
        { id: 'grid-master', name: 'Grid Master (Bento Box Layout)' },
        { id: 'high-impact-lead', name: 'High-Impact Lead (Metric-Driven)' }
    ];

    useEffect(() => {
        handleCalculateAts();
    }, [resumeData]);

    const handleCalculateAts = async () => {
        setIsCalculating(true);
        const score = await getAtsScore(resumeData);
        setAtsScore(score);
        setIsCalculating(false);
    };

    const handleOptimize = async () => {
        setIsOptimizing(true);
        const optimizedData = await optimizeResumeContent(resumeData);
        setResumeData(optimizedData);
        setIsOptimizing(false);
    };

    const handleLoadDemoData = () => {
        setResumeData({
            fullName: 'Mayur Gavali',
            email: 'mayurgavali0512@gmail.com',
            phone: '9370369090',
            location: 'Pune',
            summary: 'Full Stack Developer with 3+ years of experience building ERP platforms and e-commerce systems from backend data layer through to customer-facing interface. Experienced in architecting complete data flows — ERP business logic, REST API sync pipelines, and React.js frontends — with working knowledge of cloud deployment, database optimization, and multi-platform API integration. Comfortable taking full ownership of a feature vertical: from MySQL schema design and Node.js API development through React.js UI delivery and AWS production deployment.',
            skills: 'Node.js, Express.js, React.js, JavaScript (ES6+), PHP (MVC), HTML5, CSS3, ERP Systems, E-commerce Platforms, Inventory Management, Stock Systems, Product Catalog Sync, Excel Import, REST API Design, Microservices, JWT, OAuth 2.0, Shopify API, WooCommerce API, OpenCart API, Razorpay, Google Maps API, MySQL, MongoDB, AWS RDS, Schema Design, Indexing, Query Optimization, AWS EC2, S3, RDS, Nginx, PM2, Git, GitHub, Postman, Hostinger, TailwindCSS, Bootstrap',
            experience: [
                {
                    company: 'Omunim Software',
                    position: 'Full Stack Developer',
                    duration: 'Jan 2026 – Present',
                    description: '- Delivered full stack development of OmunimMatrix — a Jewelry ERP system — taking ownership of backend API design, MySQL data modeling, frontend architecture, and ERP-to-e-commerce integration layer\n- Engineered ERP-to-E-commerce data sync pipeline that propagates stock levels, product catalog updates, and pricing changes from the ERP backend to the e-commerce storefront via REST API — ensuring zero data duplication and real-time consistency\n- Built and owned the Stock Panel module end-to-end, covering multi-variant jewelry product management (metal type, weight, purity, design), inventory lifecycle tracking, and stock status workflows\n- Developed e-commerce frontend independently from scratch, consuming ERP APIs to display live product catalog, inventory availability, and pricing — aligning every storefront view with real-time ERP state\n- Implemented Excel import pipeline for bulk data onboarding, enabling clients to upload large product and business datasets with structured validation, error feedback, and optimized batch MySQL writes\n- Delivered JWT authentication with RBAC across all ERP and e-commerce APIs, supporting multi-role access patterns for admin, manager, and vendor users'
                },
                {
                    company: 'Deinertech Solution Pvt. Ltd.',
                    position: 'Software Engineer',
                    duration: 'Aug 2025 – Oct 2025',
                    description: '- Developed full stack features spanning Node.js REST API backend and React.js frontend, supporting multiple client-facing business modules\n- Architected microservice-based backend enabling modular feature deployment, independent service scaling, and decoupled system design\n- Integrated payment gateway and Google Maps API with complete request validation, error handling, and production-tested edge case management\n- Improved system performance by 40% backend and 20% frontend through query optimization, code refactoring, and React component load optimization'
                },
                {
                    company: 'Textronics Design Systems Pvt. Ltd.',
                    position: 'Junior Software Developer',
                    duration: 'May 2023 – Jul 2025',
                    description: '- Delivered full stack Virtual Try-On platform — TensorFlow image pipeline backend, Node.js API layer, and React.js frontend — deployed on AWS serving active e-commerce users\n- Built cross-platform e-commerce integration layer connecting Shopify, WooCommerce, and OpenCart through a unified Node.js API — enabling consistent product sync and order management across all three platforms\n- Reduced frontend load time by 20% through React component optimization, lazy loading, code splitting, and static asset compression\n- Achieved 50% MySQL query performance improvement through schema redesign, indexing strategy, and query plan optimization for high-volume product data\n- Automated vendor data workflows replacing manual spreadsheet processes with an Excel import/export pipeline integrated into the full stack application'
                }
            ],
            projects: [
                {
                    name: 'OmunimMatrix – Jewelry ERP & E-commerce',
                    description: 'End-to-end full stack delivery of a Jewelry ERP platform with modular backend, REST API sync to e-commerce, React.js customer storefront, Excel bulk import, and JWT-secured multi-role authentication.',
                    link: ''
                },
                {
                    name: 'Virtual Try-On E-commerce Platform',
                    description: 'Full stack AR try-on platform integrating TensorFlow image processing, unified multi-platform e-commerce API layer, and React.js product catalog interface.',
                    link: ''
                },
                {
                    name: 'Design Archive – 3D Catalog System',
                    description: 'MERN stack product catalog with 3D texture mapping, fast search capabilities, design catalog management, and Node.js + MongoDB backend API layer.',
                    link: ''
                },
                {
                    name: 'Tailor-i Vendor Dashboard',
                    description: 'Full stack vendor management portal with automated data migration, Excel-based import/export pipelines, image compression, and optimized batch data processing.',
                    link: ''
                }
            ],
            education: [
                {
                    school: 'Savitribai Phule Pune University',
                    degree: 'Master of Computer Science (MCS)',
                    year: '2022 – 2024'
                }
            ],
            certifications: [
                {
                    name: 'IIT Bombay – Project Training: Java and Web Technologies',
                    issuer: 'IIT Bombay',
                    year: '2022'
                },
                {
                    name: 'Software Development Internship – Test Yantra Solutions',
                    issuer: 'Test Yantra Software Solutions Pvt. Ltd.',
                    year: '2023'
                }
            ]
        });
    };

    const handleUpdate = (field, value) => {
        setResumeData(prev => ({ ...prev, [field]: value }));
    };

    const handleListUpdate = (key, index, field, value) => {
        const list = [...(resumeData[key] || [])];
        if (list[index]) {
            list[index][field] = value;
            setResumeData(prev => ({ ...prev, [key]: list }));
        }
    };

    const addListItem = (key, skeleton) => {
        setResumeData(prev => ({
            ...prev,
            [key]: [...(prev[key] || []), skeleton]
        }));
    };

    const removeListItem = (key, index) => {
        const currentList = resumeData[key] || [];
        if (currentList.length <= 1) return;
        const list = [...currentList];
        list.splice(index, 1);
        setResumeData(prev => ({ ...prev, [key]: list }));
    };

    return (
        <div className="bg-[#FFFFFF] min-h-screen">
            {/* Feature Header */}
            <div className="bg-[#0F172A] border-b border-white/5 py-10 mb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0 text-center lg:text-left">
                        <div>
                            <div className="flex items-center justify-center lg:justify-start space-x-2 text-[#F59E0B] text-xs font-black uppercase tracking-[0.2em] mb-3">
                                <Target className="w-4 h-4" />
                                <span>Enterprise Architect</span>
                            </div>
                            <h1 className="text-3xl font-extrabold text-white tracking-tight">Advanced ATS Resume Engine</h1>
                            <p className="text-gray-400 mt-2 max-w-lg font-medium opacity-80 text-sm">Design mission-critical career assets optimized for high-performance enterprise role alignment.</p>
                        </div>

                        <div className="flex flex-wrap justify-center lg:justify-end gap-3">
                            {/* Template Switcher */}
                            <div className="relative group">
                                <div className="flex items-center bg-white/5 border border-white/20 rounded-xl px-4 py-2.5 text-white text-xs font-bold cursor-pointer hover:bg-white/10 transition-all">
                                    <Layout className="w-4 h-4 mr-2 text-[#F59E0B]" />
                                    <span>Template: {templates.find(t => t.id === templateId)?.name}</span>
                                    <ChevronDown className="ml-2 w-3 h-3 opacity-50" />
                                </div>
                                <div className="absolute top-full right-0 mt-2 w-56 bg-[#111827] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                                    {templates.map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => setTemplateId(t.id)}
                                            className={`w-full text-left px-5 py-3 text-xs font-bold transition-all border-b border-white/5 last:border-0 ${templateId === t.id ? 'bg-[#F97316] text-white' : 'text-gray-300 hover:bg-white/5'
                                                }`}
                                        >
                                            {t.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleLoadDemoData}
                                className="bg-white/5 text-white border border-white/20 px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-white/10 transition-all flex items-center shadow-lg"
                            >
                                <Zap className="w-4 h-4 mr-2 text-[#F59E0B] fill-current" />
                                Load Demo Resume
                            </button>

                            <button
                                onClick={handleOptimize}
                                disabled={isOptimizing}
                                className="bg-white/5 text-white border border-white/20 px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-white/10 transition-all flex items-center shadow-lg"
                            >
                                {isOptimizing ? <Loader2 className="w-4 h-4 mr-2 animate-spin text-[#F59E0B]" /> : <Sparkles className="w-4 h-4 mr-2 text-[#F59E0B]" />}
                                AI Optimize
                            </button>

                            <button
                                className="bg-[#F97316] text-white px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-[#EA580C] transition-all shadow-xl shadow-[#F97316]/20 flex items-center"
                                onClick={() => window.print()}
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Export PDF
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Editor Side */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-8 max-h-[calc(100vh-200px)] overflow-y-auto pr-4 custom-scrollbar">
                        {/* ATS Score Insight */}
                        <div className="bg-[#0F172A] p-6 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 group-hover:scale-110 transition-transform">
                                <BarChart className="w-16 h-16 text-white" />
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Market Readiness Score</h3>
                                {isCalculating && <Loader2 className="w-3 h-3 text-[#F59E0B] animate-spin" />}
                            </div>
                            <div className="flex items-end space-x-3 mb-4">
                                <span className="text-4xl font-black text-white tracking-tighter">{atsScore || '--'}</span>
                                <span className="text-sm font-bold text-gray-400 mb-1">/ 100</span>
                                <span className={`ml-auto text-[10px] font-black px-3 py-1 rounded-full border ${atsScore > 80 ? 'bg-green-500/10 border-green-500/20 text-green-500' :
                                    atsScore > 50 ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' :
                                        'bg-red-500/10 border-red-500/20 text-red-500'
                                    }`}>
                                    {atsScore > 80 ? 'OPTIMIZED' : atsScore > 50 ? 'IMPROVING' : 'INCOMPLETE'}
                                </span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-1000 ${atsScore > 80 ? 'bg-green-500' : atsScore > 50 ? 'bg-[#F97316]' : 'bg-red-500'
                                        }`}
                                    style={{ width: `${atsScore || 0}%` }}
                                ></div>
                            </div>
                        </div>

                        <ResumeForm
                            data={resumeData}
                            onChange={handleUpdate}
                            onListChange={handleListUpdate}
                            addListItem={addListItem}
                            removeListItem={removeListItem}
                        />
                    </div>

                    {/* Preview Side */}
                    <div className="hidden xl:block xl:col-span-7 sticky top-48 w-full overflow-hidden">
                        <div className="bg-[#0F172A] p-2 rounded-t-2xl border-x border-t border-white/10 flex items-center justify-center space-x-3 max-w-[210mm] mx-auto">
                            <FileText className="w-3 h-3 text-[#F59E0B]" />
                            <p className="text-[10px] text-white/50 uppercase tracking-[0.3em] font-black">ATS High-Fidelity Simulator</p>
                        </div>
                        <div className="w-full overflow-hidden flex justify-center">
                            <div className="bg-[#FFFFFF] border-x border-b border-gray-100 shadow-2xl transform scale-[0.8] origin-top transition-all duration-500 hover:scale-[0.82] w-[210mm] shrink-0">
                                <ResumePreview data={resumeData} templateId={templateId} />
                            </div>
                        </div>
                        <div className="mt-8 p-4 bg-[#FFFBEB] border border-[#F59E0B]/10 rounded-xl text-center">
                            <p className="text-[10px] text-[#0F172A] font-black uppercase tracking-widest opacity-60">
                                Templates are engineered for maximum token visibility in major tracking protocols.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
