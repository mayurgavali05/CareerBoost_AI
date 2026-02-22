import React from 'react';
import FresherTemplate from './templates/Fresher';
import ExperienceTemplate from './templates/Experience';
import SoftwareEngineerTemplate from './templates/SoftwareEngineer';
import BackendNodeTemplate from './templates/BackendNode';
import ManagerLeadTemplate from './templates/ManagerLead';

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
            default:
                return <ExperienceTemplate data={data} />;
        }
    };

    return (
        <div className="bg-white min-h-[1123px] w-full shadow-2xl print:shadow-none mx-auto overflow-hidden">
            {renderTemplate()}
        </div>
    );
};

export default ResumePreview;
