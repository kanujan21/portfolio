import React, { useState, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedText from '../atoms/AnimatedText';
import Text from '../atoms/Text';
import useScrollReveal from '../../hooks/useScrollReveal';
import './Testimonials.css';

const testimonials = [
    {
        name: 'Nicholas Watson',
        location: 'United States',
        text: '"Edwin brought our vision to life with such skill and precision. From the first meeting to the final delivery, his attention to detail and creative input were unmatched. He transformed our vague ideas into a masterpiece that truly exceeded our expectations. Highly recommend working with him!"'
    },
    {
        name: 'Sarah Johnson',
        location: 'United Kingdom',
        text: '"Collaborating with Edwin was an absolute pleasure. His ability to understand our brand identity and translate it into a stunning visual experience was remarkable. The project was delivered ahead of schedule and the quality was top-notch."'
    }
];

const Testimonials: React.FC = () => {
    useScrollReveal();
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState<'left' | 'right'>('right');

    const goTo = useCallback((index: number) => {
        setDirection(index > activeIndex ? 'right' : 'left');
        setActiveIndex(index);
    }, [activeIndex]);

    const goNext = useCallback(() => {
        setDirection('right');
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, []);

    const goPrev = useCallback(() => {
        setDirection('left');
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }, []);

    return (
        <section className="testimonials-section container">
            <div className="section-header reveal-left">
                <AnimatedText
                    text="See Our Testimonials"
                    variant="h2"
                    type="words"
                />
                <Text variant="p" color="muted" className="section-desc">
                    The experiences of my clients are a testament to the dedication and quality I
                    bring to every project. Here's what they have to say about working with me.
                </Text>
            </div>

            <div className="testimonial-slider reveal">
                <Quote size={60} className="quote-icon" />

                <div className="testimonial-content-wrapper">
                    <div
                        className={`testimonial-content slide-${direction}`}
                        key={activeIndex}
                    >
                        <Text variant="p" className="testimonial-text">
                            {testimonials[activeIndex].text}
                        </Text>

                        <div className="testimonial-author">
                            <div className="author-img-placeholder">
                                <span className="author-initial">
                                    {testimonials[activeIndex].name[0]}
                                </span>
                            </div>
                            <div className="author-info">
                                <Text variant="h3" className="author-name">
                                    {testimonials[activeIndex].name}
                                </Text>
                                <Text variant="span" color="muted" className="author-location">
                                    {testimonials[activeIndex].location}
                                </Text>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="slider-controls">
                    <button className="slider-btn" onClick={goPrev} aria-label="Previous testimonial">
                        <ChevronLeft size={20} />
                    </button>

                    <div className="slider-dots">
                        {testimonials.map((_, i) => (
                            <span
                                key={i}
                                className={`dot ${i === activeIndex ? 'active' : ''}`}
                                onClick={() => goTo(i)}
                            ></span>
                        ))}
                    </div>

                    <button className="slider-btn" onClick={goNext} aria-label="Next testimonial">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
