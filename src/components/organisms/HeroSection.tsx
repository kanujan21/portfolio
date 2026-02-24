import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import AnimatedText from '../atoms/AnimatedText';
import MagneticButton from '../atoms/MagneticButton';
import profileImg from '../../assets/p1.jpeg';
import './HeroSection.css';

const HeroSection: React.FC = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="hero">
            {/* Floating particles */}
            <div className="hero-particles">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${6 + Math.random() * 8}s`,
                            width: `${2 + Math.random() * 4}px`,
                            height: `${2 + Math.random() * 4}px`,
                        }}
                    />
                ))}
            </div>

            <div className="container hero-grid">
                <div className={`hero-content ${isLoaded ? 'loaded' : ''}`}>
                    <div className={`hero-badge-wrapper ${isLoaded ? 'loaded' : ''}`}>
                        <div className="hero-badge-unique">
                            <div className="badge-logo-mark">
                                <svg width="24" height="24" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M22 2L39.3 12V32L22 42L4.7 32V12L22 2Z"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        fill="none"
                                    />
                                    <text
                                        x="50%"
                                        y="58%"
                                        dominantBaseline="middle"
                                        textAnchor="middle"
                                        fontFamily="var(--font-heading)"
                                        fontSize="14"
                                        fontWeight="900"
                                        fill="currentColor"
                                        style={{ letterSpacing: '-0.5px' }}
                                    >SK</text>
                                </svg>
                                <span className="badge-pulse-dot"></span>
                            </div>
                            <span className="badge-text">Available for Work</span>
                        </div>
                    </div>

                    <div className="hero-greeting">
                        <AnimatedText
                            text="Hi! There I'm"
                            variant="span"
                            className="hero-hi accent"
                            type="words"
                            delay={0.3}
                        />
                    </div>

                    <AnimatedText
                        text="PROFESSIONAL"
                        variant="h1"
                        className="hero-main-title"
                        type="chars"
                        delay={0.5}
                    />
                    <h1 className="hero-main-title hero-title-accent">
                        <AnimatedText
                            text="FULL STACK"
                            variant="span"
                            className="accent"
                            type="chars"
                            delay={0.9}
                        />
                    </h1>
                    <AnimatedText
                        text="DEVELOPER"
                        variant="h1"
                        className="hero-main-title"
                        type="chars"
                        delay={1.3}
                    />

                    <p className={`hero-description ${isLoaded ? 'loaded' : ''}`}>
                        I'm Saravanapavan Kanujan, a Full Stack Developer specializing in building
                        scalable web applications with React and Spring Boot. I craft efficient,
                        user-friendly digital experiences that bridge the gap between complex backend logic and stunning frontend design.
                    </p>

                    <div className={`hero-btn-group ${isLoaded ? 'loaded' : ''}`}>
                        <MagneticButton className="view-works-magnetic">
                            <a href="#projects" className="view-works-btn">
                                VIEW ALL WORKS <ArrowRight size={18} />
                            </a>
                        </MagneticButton>
                        <MagneticButton className="download-cv-magnetic">
                            <a
                                href="/Saravanabavan-Kanujan-Resume1.pdf"
                                download
                                className="download-cv-btn"
                            >
                                DOWNLOAD CV
                            </a>
                        </MagneticButton>
                    </div>
                </div>

                <div className={`hero-visual ${isLoaded ? 'loaded' : ''}`}>
                    <div className="visual-container">
                        {/* Rotating ring 1 */}
                        <div className="orbit-ring orbit-ring-1">
                            <div className="orbit-dot"></div>
                        </div>

                        {/* Rotating ring 2 */}
                        <div className="orbit-ring orbit-ring-2">
                            <div className="orbit-dot"></div>
                        </div>

                        <div className="brush-circle"></div>

                        <div className="portrait-wrapper">
                            <img src={profileImg} alt="Saravanapavan Kanujan" className="portrait-image" />
                            <div className="portrait-overlay"></div>
                        </div>

                        {/* Tech decoration */}
                        <div className="tech-badge tech-badge-1">
                            <span className="tech-icon">⚛️</span>
                            <span>React.js</span>
                        </div>
                        <div className="tech-badge tech-badge-2">
                            <span className="tech-icon">🍃</span>
                            <span>Spring Boot</span>
                        </div>
                        <div className="tech-badge tech-badge-3">
                            <span className="tech-icon">🐍</span>
                            <span>Python</span>
                        </div>

                        <div className="background-nodes">
                            <svg width="100%" height="100%" viewBox="0 0 400 400">
                                <defs>
                                    <linearGradient id="circuit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path d="M0 100 L100 100 L120 120 L200 120" stroke="url(#circuit-grad)" fill="none" strokeWidth="1" />
                                <path d="M400 200 L300 200 L280 180 L200 180" stroke="url(#circuit-grad)" fill="none" strokeWidth="1" />
                                <path d="M100 400 L100 300 L80 280 L0 280" stroke="url(#circuit-grad)" fill="none" strokeWidth="1" />

                                <text x="20" y="40" fill="var(--primary)" fontSize="10" opacity="0.3" fontFamily="monospace">0101</text>
                                <text x="350" y="350" fill="var(--primary)" fontSize="10" opacity="0.3" fontFamily="monospace">1011</text>
                                <text x="320" y="50" fill="var(--primary)" fontSize="10" opacity="0.3" fontFamily="monospace">&lt;/&gt;</text>
                                <text x="50" y="320" fill="var(--primary)" fontSize="10" opacity="0.3" fontFamily="monospace">{`{ }`}</text>

                                <circle cx="50" cy="50" r="2" fill="var(--primary)" opacity="0.3" />
                                <circle cx="250" cy="150" r="2" fill="var(--primary)" opacity="0.3" />
                                <circle cx="350" cy="80" r="2" fill="var(--primary)" opacity="0.3" />
                                <circle cx="100" cy="300" r="2" fill="var(--primary)" opacity="0.3" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="scroll-line"></div>
                <span>Scroll</span>
            </div>

            <div className="section-divider"></div>
        </section>
    );
};

export default HeroSection;
