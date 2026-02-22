import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-9xl font-extrabold text-blue-100">404</h1>
            <div className="absolute">
                <h2 className="text-3xl font-bold text-gray-900 mt-4">Page Not Found</h2>
                <p className="text-gray-500 mt-2 mb-8">The page you're looking for doesn't exist or has been moved.</p>
                <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                    Go Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
