import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, User, Briefcase, Mail, Github, Linkedin } from 'lucide-react';

import './Navbar.css';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const socialLinks = [
        { icon: <Linkedin size={18} />, path: 'https://linkedin.com/in/saravanapavan-kanujan', label: 'LinkedIn' },
        { icon: <Github size={18} />, path: 'https://github.com/kanujan21', label: 'GitHub' },
        { icon: <Mail size={18} />, path: 'mailto:kanujankanu21@gmail.com', label: 'Email' },
    ];

    const sideLinks = [
        { icon: <Home size={20} />, path: '/', label: 'Home' },
        { icon: <User size={20} />, path: '/about', label: 'About' },
        { icon: <Briefcase size={20} />, path: '/projects', label: 'Work' },
        { icon: <Mail size={20} />, path: '/contact', label: 'Contact' },
    ];

    return (
        <>
            <header className={`top-header ${scrolled ? 'scrolled' : ''}`}>
                <div className="header-container">
                    <NavLink to="/" className="logo">
                        <div className="logo-mark">
                            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* Hexagonal border */}
                                <path
                                    d="M22 2L39.3 12V32L22 42L4.7 32V12L22 2Z"
                                    stroke="var(--primary)"
                                    strokeWidth="1.5"
                                    fill="none"
                                    className="logo-hex"
                                />
                                {/* Inner glow ring */}
                                <path
                                    d="M22 6L36 14V30L22 38L8 30V14L22 6Z"
                                    stroke="var(--primary)"
                                    strokeWidth="0.5"
                                    fill="rgba(0, 255, 157, 0.04)"
                                    className="logo-hex-inner"
                                />
                                {/* SK Monogram */}
                                <text
                                    x="22"
                                    y="26"
                                    textAnchor="middle"
                                    fontFamily="var(--font-heading)"
                                    fontSize="15"
                                    fontWeight="700"
                                    fill="var(--primary)"
                                    letterSpacing="1"
                                >
                                    SK
                                </text>
                            </svg>
                            <div className="logo-glow"></div>
                        </div>
                    </NavLink>

                    <div className="social-icons">
                        {socialLinks.map((social, i) => (
                            <a
                                key={i}
                                href={social.path}
                                target="_blank"
                                rel="noreferrer"
                                className="social-link"
                                aria-label={social.label}
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </header>

            <nav className="side-nav">
                <div className="side-nav-links">
                    {sideLinks.map((link, i) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}
                            style={{ animationDelay: `${i * 0.1 + 0.5}s` }}
                        >
                            <span className="icon-wrapper">{link.icon}</span>
                            <span className="link-label">{link.label}</span>
                        </NavLink>
                    ))}
                </div>
            </nav>
        </>
    );
};

export default Navbar;
