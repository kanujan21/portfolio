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
        githubUrl: 'https://github.com/sk-saravana/restaurant-management',
        liveUrl: '#',
        id: 1
    },
    {
        title: 'Paddy Leaf Disease Identifier',
        tech: ['Python', 'Flask', 'CNN'],
        desc: 'Deep learning system for identifying paddy diseases from leaf images.',
        githubUrl: 'https://github.com/sk-saravana/paddy-disease-identifier',
        liveUrl: '#',
        images: [
            '/assets/projects/paddy/paddy-1.png',
            '/assets/projects/paddy/paddy-2.png',
            '/assets/projects/paddy/paddy-3.png',
            '/assets/projects/paddy/paddy-4.png'
        ],
        id: 2
    },
    {
        title: 'ATM Simulation System',
        tech: ['React', 'TypeScript', 'MySQL'],
        desc: 'Secure banking simulation with transaction handling and account management.',
        githubUrl: 'https://github.com/sk-saravana/atm-system',
        liveUrl: 'https://atm-frontend-ten.vercel.app/',
        images: [
            '/assets/projects/atm/atm-1.png',
            '/assets/projects/atm/atm-2.png',
            '/assets/projects/atm/atm-3.png',
            '/assets/projects/atm/atm-4.png',
            '/assets/projects/atm/atm-5.png'
        ],
        id: 3
    },
    {
        title: 'Social Media Web App',
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        desc: 'Responsive social platform with post creation and real-time UI updates.',
        githubUrl: '#',
        liveUrl: 'https://social-app-model.vercel.app/',
        images: [
            '/assets/projects/social/social-1.png',
            '/assets/projects/social/social-2.png',
            '/assets/projects/social/social-3.png'
        ],
        id: 4
    },
    {
        title: 'FoodOrdering Platform',
        tech: ['React', 'JavaScript', 'Tailwind'],
        desc: 'Modern E-commerce interface with real-time search and filtering.',
        githubUrl: '#',
        liveUrl: 'https://food-app-beige-five.vercel.app/',
        images: [
            '/assets/projects/food/food-1.png',
            '/assets/projects/food/food-2.png',
            '/assets/projects/food/food-3.png',
            '/assets/projects/food/food-4.png'
        ],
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
                            githubUrl={project.githubUrl}
                            liveUrl={project.liveUrl}
                            index={index}
                            images={project.images}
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
