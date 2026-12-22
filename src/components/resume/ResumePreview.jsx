import React from 'react';
import FresherTemplate from './templates/Fresher';
import ExperienceTemplate from './templates/Experience';
import SoftwareEngineerTemplate from './templates/SoftwareEngineer';
import BackendNodeTemplate from './templates/BackendNode';
import ManagerLeadTemplate from './templates/ManagerLead';
import TheMainCharacterTemplate from './templates/TheMainCharacter';
import TheBlueprintTemplate from './templates/TheBlueprint';
import ModernMuseTemplate from './templates/ModernMuse';
import TechStackProTemplate from './templates/TechStackPro';
import CareerGlowUpTemplate from './templates/CareerGlowUp';
import DigitalNomadTemplate from './templates/DigitalNomad';
import TheHustleTemplate from './templates/TheHustle';
import MinimalistKingTemplate from './templates/MinimalistKing';
import TheAlphaTemplate from './templates/TheAlpha';
import AestheticAFTemplate from './templates/AestheticAF';
import GridMasterTemplate from './templates/GridMaster';
import HighImpactLeadTemplate from './templates/HighImpactLead';

const ResumePreview = ({ data, templateId }) => {
    const renderTemplate = () => {
        switch (templateId) {
            case 'fresher':
                return <FresherTemplate data={data} />;
            case 'experienced':
                return <ExperienceTemplate data={data} />;
            case 'software-engineer':
                return <SoftwareEngineerTemplate data={data} />;
            case 'backend-node':
                return <BackendNodeTemplate data={data} />;
            case 'manager-lead':
                return <ManagerLeadTemplate data={data} />;
            case 'main-character':
                return <TheMainCharacterTemplate data={data} />;
            case 'blueprint':
                return <TheBlueprintTemplate data={data} />;
            case 'modern-muse':
                return <ModernMuseTemplate data={data} />;
            case 'tech-stack-pro':
                return <TechStackProTemplate data={data} />;
            case 'career-glow-up':
                return <CareerGlowUpTemplate data={data} />;
            case 'digital-nomad':
                return <DigitalNomadTemplate data={data} />;
            case 'the-hustle':
                return <TheHustleTemplate data={data} />;
            case 'minimalist-king':
                return <MinimalistKingTemplate data={data} />;
            case 'the-alpha':
                return <TheAlphaTemplate data={data} />;
            case 'aesthetic-af':
                return <AestheticAFTemplate data={data} />;
            case 'grid-master':
                return <GridMasterTemplate data={data} />;
            case 'high-impact-lead':
                return <HighImpactLeadTemplate data={data} />;
            default:
                return <ExperienceTemplate data={data} />;
        }
    };

    return (
        <div className="bg-white min-h-[1123px] w-[210mm] shadow-2xl print:shadow-none mx-auto overflow-hidden">
            {renderTemplate()}
        </div>
    );
};

export default ResumePreview;
