import React, { useEffect, useRef, useState, useCallback } from 'react';
import './AnimatedText.css';

interface AnimatedTextProps {
    text: string;
    className?: string;
    variant?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
    delay?: number;
    type?: 'words' | 'chars' | 'lines';
    style?: React.CSSProperties;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
    text,
    className = '',
    variant = 'h1',
    delay = 0,
    type = 'words',
    style,
}) => {
    const elementRef = useRef<HTMLElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    const setRef = useCallback((node: HTMLElement | null) => {
        elementRef.current = node;
    }, []);

    useEffect(() => {
        const node = elementRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const renderContent = () => {
        if (type === 'chars') {
            return text.split('').map((char, i) => (
                <span
                    key={i}
                    className={`anim-char ${isVisible ? 'visible' : ''}`}
                    style={{ transitionDelay: `${delay + i * 0.03}s` }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </span>
            ));
        }

        if (type === 'words') {
            return text.split(' ').map((word, i) => (
                <span key={i} className="anim-word-wrapper">
                    <span
                        className={`anim-word ${isVisible ? 'visible' : ''}`}
                        style={{ transitionDelay: `${delay + i * 0.08}s` }}
                    >
                        {word}
                    </span>
                </span>
            ));
        }

        return (
            <span
                className={`anim-line ${isVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${delay}s` }}
            >
                {text}
            </span>
        );
    };

    const Tag = variant as React.ElementType;

    return (
        <Tag
            ref={setRef}
            className={`animated-text ${className}`}
            style={style}
        >
            {renderContent()}
        </Tag>
    );
};

export default AnimatedText;
