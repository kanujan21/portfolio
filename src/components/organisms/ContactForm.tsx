import React, { useState } from 'react';
import { Send } from 'lucide-react';
import AnimatedText from '../atoms/AnimatedText';
import Text from '../atoms/Text';
import MagneticButton from '../atoms/MagneticButton';
import useScrollReveal from '../../hooks/useScrollReveal';
import './ContactForm.css';

const ContactForm: React.FC = () => {
    useScrollReveal();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: "08480396-931b-410a-ae83-8472fdfbb60a", // Free Access Key
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    subject: formData.subject,
                    message: formData.message,
                })
            });

            const result = await response.json();
            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <section className="contact-section container">
            <div className="contact-grid">
                <div className="contact-info reveal-left">
                    <AnimatedText
                        text="Let's Work Together"
                        variant="h2"
                        type="words"
                        className="contact-title"
                    />
                    <Text variant="p" color="muted" className="section-desc">
                        Ready to bring your ideas to life? Get in touch and let's discuss how I can help
                        you achieve your goals.
                    </Text>

                    <div className="contact-details">
                        <div className="contact-detail-item">
                            <span className="detail-label">Email</span>
                            <span className="detail-value">kanujankanu21@gmail.com</span>
                        </div>
                        <div className="contact-detail-item">
                            <span className="detail-label">Location</span>
                            <span className="detail-value">Mallavi, Sri Lanka</span>
                        </div>
                    </div>

                    <div className="contact-socials">
                        <a href="https://www.linkedin.com/in/saravanapavan-kanujan-954a61328/" target="_blank" rel="noopener noreferrer" className="social-pill">LinkedIn</a>
                        <a href="https://github.com/kanujan21" target="_blank" rel="noopener noreferrer" className="social-pill">GitHub</a>
                        <a href="mailto:kanujankanu21@gmail.com" className="social-pill">Email</a>
                    </div>
                </div>

                <form className="contact-form reveal-right" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <input
                                type="text"
                                name="name"
                                placeholder=" "
                                className="form-input"
                                id="contact-name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <label htmlFor="contact-name" className="form-label">Full Name*</label>
                            <div className="input-highlight"></div>
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                name="email"
                                placeholder=" "
                                className="form-input"
                                id="contact-email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <label htmlFor="contact-email" className="form-label">Email*</label>
                            <div className="input-highlight"></div>
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <input
                                type="text"
                                name="phone"
                                placeholder=" "
                                className="form-input"
                                id="contact-phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            <label htmlFor="contact-phone" className="form-label">Phone</label>
                            <div className="input-highlight"></div>
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                name="subject"
                                placeholder=" "
                                className="form-input"
                                id="contact-subject"
                                value={formData.subject}
                                onChange={handleChange}
                            />
                            <label htmlFor="contact-subject" className="form-label">Subject</label>
                            <div className="input-highlight"></div>
                        </div>
                    </div>
                    <div className="form-group">
                        <textarea
                            name="message"
                            placeholder=" "
                            className="form-textarea"
                            id="contact-message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                        <label htmlFor="contact-message" className="form-label textarea-label">Message*</label>
                        <div className="input-highlight"></div>
                    </div>

                    <div className="form-footer">
                        <MagneticButton
                            className={`contact-submit-magnetic ${status === 'sending' ? 'disabled' : ''}`}
                        >
                            <button
                                type="submit"
                                className="contact-submit"
                                disabled={status === 'sending'}
                            >
                                {status === 'sending' ? 'SENDING...' : (
                                    <>LET'S TALK <Send size={16} /></>
                                )}
                            </button>
                        </MagneticButton>

                        {status === 'success' && (
                            <p className="status-msg success">Message sent successfully! I'll get back to you soon.</p>
                        )}
                        {status === 'error' && (
                            <p className="status-msg error">Something went wrong. Please try again later.</p>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
