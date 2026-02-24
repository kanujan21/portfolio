import React from 'react';
import Text from '../atoms/Text';
import Input from '../atoms/Input';
import './FormField.css';

interface FormFieldProps {
    label: string;
    name: string;
    type?: 'text' | 'email' | 'password' | 'textarea';
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    required?: boolean;
    error?: string;
}

const FormField: React.FC<FormFieldProps> = ({
    label,
    name,
    type,
    placeholder,
    value,
    onChange,
    required,
    error,
}) => {
    return (
        <div className="form-field">
            <label htmlFor={name} className="form-label">
                <Text variant="small" weight="medium">{label}{required && ' *'}</Text>
            </label>
            <Input
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
            />
            {error && <Text variant="small" color="secondary" className="error-text">{error}</Text>}
        </div>
    );
};

export default FormField;
