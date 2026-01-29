import React from 'react';

interface NumberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const NumberInput: React.FC<NumberInputProps> = ({ label, error, ...rest }) => {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <input type="number" {...rest} />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
};

export default NumberInput;
