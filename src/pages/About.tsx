import React from 'react';
import MainLayout from '../components/templates/MainLayout';
import SkillsGrid from '../components/organisms/SkillsGrid';
import AnimatedText from '../components/atoms/AnimatedText';
import Text from '../components/atoms/Text';
import useScrollReveal from '../hooks/useScrollReveal';

const AboutPage: React.FC = () => {
    useScrollReveal();

    return (
        <MainLayout>
            <section className="about-page container" style={{ paddingTop: '120px' }}>
                <div className="reveal">
                    <AnimatedText
                        text="About Saravanapavan Kanujan"
                        variant="h1"
                        type="words"
                        className="brush-stroke"
                        style={{ marginBottom: '40px' }}
                    />
                </div>
                <div className="reveal" style={{ marginBottom: '60px', maxWidth: '800px', transitionDelay: '0.2s' }}>
                    <Text variant="p" color="muted" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
                        I am Saravanapavan Kanujan, a passionate Full Stack Developer with a strong foundation in building modern web applications.
                        My journey in software development is driven by a curiosity to solve complex problems and create seamless digital experiences.
                    </Text>
                    <Text variant="p" color="muted" style={{ marginTop: '20px', lineHeight: '1.8', fontSize: '1.1rem' }}>
                        With expertise in both frontend and backend technologies, I focus on writing clean, maintainable code and building
                        performant applications that deliver real value. I enjoy the challenge of learning new things and staying at the
                        forefront of industry trends.
                    </Text>
                </div>
                <SkillsGrid />
            </section>
        </MainLayout>
    );
};

export default AboutPage;
