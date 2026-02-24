import React from 'react';
import ProjectCard from '../molecules/ProjectCard';
import AnimatedText from '../atoms/AnimatedText';
import Text from '../atoms/Text';
import useScrollReveal from '../../hooks/useScrollReveal';
import './ProjectsGrid.css';

const projects = [
    {
        title: 'Restaurant Management System',
        tech: ['React.js', 'Spring Boot', 'MySQL'],
        desc: 'Full-stack system for managing orders, billing, and user authentication.',
        id: 1
    },
    {
        title: 'Paddy Leaf Disease Identifier',
        tech: ['Python', 'Flask', 'CNN'],
        desc: 'Deep learning system for identifying paddy diseases from leaf images.',
        id: 2
    },
    {
        title: 'ATM Simulation System',
        tech: ['React', 'TypeScript', 'MySQL'],
        desc: 'Secure banking simulation with transaction handling and account management.',
        id: 3
    },
    {
        title: 'Social Media Web App',
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        desc: 'Responsive social platform with post creation and real-time UI updates.',
        id: 4
    },
    {
        title: 'FoodOrdering Platform',
        tech: ['React', 'JavaScript', 'Tailwind'],
        desc: 'Modern E-commerce interface with real-time search and filtering.',
        id: 5
    },
];

const ProjectsGrid: React.FC = () => {
    useScrollReveal();

    return (
        <section className="projects-section container">
            <div className="section-header reveal">
                <AnimatedText
                    text="See My Works"
                    variant="h2"
                    type="words"
                    className="projects-title"
                />
                <Text variant="p" color="muted" className="section-desc">
                    Welcome to a collection of my creative and innovative projects. Each work reflects
                    my commitment to quality, creativity and cutting-edge results.
                </Text>
            </div>

            <div className="projects-masonry">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="reveal-scale"
                        style={{ transitionDelay: `${index * 0.08}s` }}
                    >
                        <ProjectCard
                            title={project.title}
                            description={project.desc}
                            technologies={project.tech}
                            githubUrl="#"
                            liveUrl="#"
                            index={index}
                        />
                    </div>
                ))}
            </div>

            <div className="pagination reveal">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
        </section>
    );
};

export default ProjectsGrid;
