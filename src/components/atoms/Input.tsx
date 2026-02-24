import React from 'react';
import './Input.css';

interface InputProps {
    type?: 'text' | 'email' | 'password' | 'textarea';
    placeholder?: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    required?: boolean;
    className?: string;
}

const Input: React.FC<InputProps> = ({
    type = 'text',
    placeholder,
    name,
    value,
    onChange,
    required = false,
    className = '',
}) => {
    if (type === 'textarea') {
        return (
            <textarea
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className={`input input-textarea ${className}`}
            />
        );
    }

    return (
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className={`input ${className}`}
        />
    );
};

export default Input;
