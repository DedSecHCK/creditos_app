import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const TextInput: React.FC<TextInputProps> = ({ label, error, ...rest }) => {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <input {...rest} />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
};

export default TextInput;
