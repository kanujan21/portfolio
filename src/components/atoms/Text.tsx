import React from 'react';
import './Text.css';

interface TextProps {
    children: React.ReactNode;
    variant?: 'h1' | 'h2' | 'h3' | 'p' | 'small' | 'span';
    className?: string;
    weight?: 'normal' | 'medium' | 'bold';
    color?: 'main' | 'muted' | 'primary' | 'secondary';
    style?: React.CSSProperties;
}

const Text: React.FC<TextProps> = ({
    children,
    variant = 'p',
    className = '',
    weight = 'normal',
    color = 'main',
    style,
}) => {
    const Tag = variant as React.ElementType;

    return (
        <Tag
            className={`text-${variant} weight-${weight} color-${color} ${className}`}
            style={style}
        >
            {children}
        </Tag>
    );
};

export default Text;
