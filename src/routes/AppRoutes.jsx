import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import NotFound from '../pages/NotFound';
import ResumeBuilder from '../components/resume/ResumeBuilder';
import CoverLetter from '../components/coverLetter/CoverLetter';
import LinkedInGenerator from '../components/linkedin/LinkedInGenerator';
import InterviewPractice from '../components/interview/InterviewPractice';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume" element={<ResumeBuilder />} />
            <Route path="/cover-letter" element={<CoverLetter />} />
            <Route path="/linkedin" element={<LinkedInGenerator />} />
            <Route path="/interview" element={<InterviewPractice />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
