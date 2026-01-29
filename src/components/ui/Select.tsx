import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

const Select: React.FC<SelectProps> = ({ label, error, children, ...rest }) => (
  <div className="field">
    {label && <label>{label}</label>}
    <select {...rest}>{children}</select>
    {error && <span className="field-error">{error}</span>}
  </div>
);

export default Select;
