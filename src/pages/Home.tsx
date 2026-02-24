import React from 'react';
import MainLayout from '../components/templates/MainLayout';
import HeroSection from '../components/organisms/HeroSection';
import TechTicker from '../components/molecules/TechTicker';
import SkillsGrid from '../components/organisms/SkillsGrid';
import ProjectsGrid from '../components/organisms/ProjectsGrid';

import ContactForm from '../components/organisms/ContactForm';
import AnimatedText from '../components/atoms/AnimatedText';
import Text from '../components/atoms/Text';
import useScrollReveal from '../hooks/useScrollReveal';

const HomePage: React.FC = () => {
    useScrollReveal();

    return (
        <MainLayout>
            <div id="home">
                <HeroSection />
                <TechTicker />
            </div>

            <div id="about" className="reveal">
                <div className="container" style={{ paddingBottom: '40px' }}>
                    <AnimatedText
                        text="About Saravanapavan Kanujan"
                        variant="h2"
                        type="words"
                        className="brush-stroke section-title"
                    />
                    <Text variant="p" color="muted" className="section-subtitle">
                        Hi, I'm Saravanapavan Kanujan, a motivated Full Stack Developer and a final-year Computer Science student at Eastern University Trincomalee Campus.
                        With a strong foundation in React and Spring Boot, I recently completed a 6-month Software Engineer Internship at Samuel Gnanam IT Centre (SGIC),
                        where I gained real-world experience in building scalable web applications and mastering the SDLC.
                    </Text>
                </div>
                <SkillsGrid />
            </div>

            <div id="projects">
                <ProjectsGrid />
            </div>



            <div id="contact">
                <ContactForm />
            </div>
        </MainLayout>
    );
};

export default HomePage;
