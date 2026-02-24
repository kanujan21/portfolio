import React from 'react';
import MainLayout from '../components/templates/MainLayout';
import ContactForm from '../components/organisms/ContactForm';
import AnimatedText from '../components/atoms/AnimatedText';
import useScrollReveal from '../hooks/useScrollReveal';

const ContactPage: React.FC = () => {
    useScrollReveal();

    return (
        <MainLayout>
            <section className="contact-page container" style={{ paddingTop: '120px' }}>
                <div className="reveal">
                    <AnimatedText
                        text="Contact Me"
                        variant="h1"
                        type="words"
                        style={{ marginBottom: '48px' }}
                    />
                </div>
                <ContactForm />
            </section>
        </MainLayout>
    );
};

export default ContactPage;
