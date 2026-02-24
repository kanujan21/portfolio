import React, { useEffect, useState } from 'react';
import './PageTransition.css';

interface PageTransitionProps {
    children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`page-transition ${isLoaded ? 'loaded' : ''}`}>
            {children}
        </div>
    );
};

export default PageTransition;
