import React, { useRef, useState, useEffect } from 'react';
import { Layout, Globe, Palette, LineChart, Code } from 'lucide-react';
import Text from '../atoms/Text';
import useScrollReveal from '../../hooks/useScrollReveal';
import './SkillsGrid.css';

const services = [
    {
        icon: <Code className="service-icon" />,
        title: 'Full Stack Development',
        desc: 'Building end-to-end applications using React and Spring Boot.',
        num: '01',
    },
    {
        icon: <Layout className="service-icon" />,
        title: 'Frontend Engineering',
        desc: 'Crafting responsive and interactive UIs with TypeScript and Tailwind.',
        num: '02',
    },
    {
        icon: <Palette className="service-icon" />,
        title: 'Backend Design',
        desc: 'Designing robust RESTful APIs and secure database architectures.',
        num: '03',
    },
    {
        icon: <Globe className="service-icon" />,
        title: 'Cloud & Deployment',
        desc: 'Deploying applications using Vercel and version control with Git.',
        num: '04',
    },
    {
        icon: <LineChart className="service-icon" />,
        title: 'Problem Solving',
        desc: 'Applying analytical thinking to solve complex technical challenges.',
        num: '05',
    }
];

const stats = [
    { value: 1, suffix: '', label: 'Internship Done' },
    { value: 10, suffix: '+', label: 'Projects Completed' },
    { value: 100, suffix: '%', label: 'Code Quality' },
    { value: 12, suffix: '+', label: 'Tech Stack Tools' },
];

const AnimatedCounter: React.FC<{ end: number; suffix: string }> = ({ end, suffix }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasStarted) {
                    setHasStarted(true);
                }
            },
            { threshold: 0.3 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [hasStarted]);

    useEffect(() => {
        if (!hasStarted) return;
        let startTime: number | null = null;
        let frame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / 2000, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) frame = requestAnimationFrame(animate);
        };

        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [hasStarted, end]);

    return <span ref={ref} className="stat-value accent">{count}{suffix}</span>;
};

const SkillsGrid: React.FC = () => {
    useScrollReveal();

    return (
        <div className="services-container container">
            <div className="stats-grid reveal">
                {stats.map((stat, i) => (
                    <div key={i} className="stat-card stagger-child" style={{ transitionDelay: `${i * 0.15}s` }}>
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                        <span className="stat-label">{stat.label}</span>
                        <div className="stat-bar">
                            <div className="stat-bar-fill" style={{ animationDelay: `${i * 0.2}s` }}></div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="services-grid">
                {services.map((service, i) => (
                    <div key={i} className="service-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                        <span className="service-num">{service.num}</span>
                        <div className="service-header">
                            <div className="service-icon-wrap">
                                {service.icon}
                            </div>
                            <Text variant="h3">{service.title}</Text>
                        </div>
                        <Text variant="p" color="muted">{service.desc}</Text>
                        <div className="service-arrow">→</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillsGrid;
