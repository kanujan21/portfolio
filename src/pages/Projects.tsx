import React from 'react';
import MainLayout from '../components/templates/MainLayout';
import ProjectsGrid from '../components/organisms/ProjectsGrid';
import AnimatedText from '../components/atoms/AnimatedText';
import Text from '../components/atoms/Text';
import useScrollReveal from '../hooks/useScrollReveal';

const ProjectsPage: React.FC = () => {
    useScrollReveal();

    return (
        <MainLayout>
            <section className="projects-page container" style={{ paddingTop: '120px' }}>
                <div className="reveal">
                    <AnimatedText
                        text="My Projects"
                        variant="h1"
                        type="words"
                        style={{ marginBottom: '20px' }}
                    />
                </div>
                <div className="reveal" style={{ transitionDelay: '0.2s' }}>
                    <Text variant="p" color="muted" style={{ maxWidth: '600px', marginBottom: '40px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        Here are some of the projects I've worked on recently. Each project is built with
                        attention to detail and focuses on solving specific user needs.
                    </Text>
                </div>
                <ProjectsGrid />
            </section>
        </MainLayout>
    );
};

export default ProjectsPage;
