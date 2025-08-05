// components/ExtrusionForm/InputField.jsx
import React from 'react';

export default function InputField({ label, name, type = 'text', value, onChange, placeholder, required = false }) {
    return (
        <div className="input-group">
            {label && <label htmlFor={name}>{label}</label>}
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="form-input"
            />
        </div>
    );
}
