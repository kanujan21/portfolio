import React, { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader: React.FC = () => {
    const [isExiting, setIsExiting] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsExiting(true), 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`preloader ${isExiting ? 'exit' : ''}`}>
            <div className="preloader-content">
                <div className="preloader-logo">
                    <svg width="80" height="80" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M22 2L39.3 12V32L22 42L4.7 32V12L22 2Z"
                            stroke="var(--primary)"
                            strokeWidth="1.5"
                            fill="none"
                            className="loader-hex"
                        />
                        <text
                            x="22"
                            y="26"
                            textAnchor="middle"
                            fontFamily="var(--font-heading)"
                            fontSize="15"
                            fontWeight="700"
                            fill="var(--primary)"
                        >
                            SK
                        </text>
                    </svg>
                </div>

                <div className="loader-track">
                    <div className="loader-fill" style={{ width: `${progress}%` }}></div>
                </div>

                <div className="loader-percentage">
                    {progress}%
                </div>
            </div>

            <div className="preloader-shutter top"></div>
            <div className="preloader-shutter bottom"></div>
        </div>
    );
};

export default Preloader;
