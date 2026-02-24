import React, { useRef, useCallback } from 'react';
import './MagneticButton.css';

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    href?: string;
    strength?: number;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    className = '',
    onClick,
    href,
    strength = 25,
}) => {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        ref.current.style.transform = `translate(${x / strength * 2}px, ${y / strength * 2}px)`;

        const inner = ref.current.querySelector('.magnetic-inner') as HTMLElement;
        if (inner) {
            inner.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
        }
    }, [strength]);

    const handleMouseLeave = useCallback(() => {
        if (!ref.current) return;
        ref.current.style.transform = 'translate(0, 0)';

        const inner = ref.current.querySelector('.magnetic-inner') as HTMLElement;
        if (inner) {
            inner.style.transform = 'translate(0, 0)';
        }
    }, []);

    const content = (
        <div
            ref={ref}
            className={`magnetic-btn ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            <span className="magnetic-inner">{children}</span>
            <span className="magnetic-glow"></span>
        </div>
    );

    if (href) {
        return <a href={href} className="magnetic-link">{content}</a>;
    }

    return content;
};

export default MagneticButton;
