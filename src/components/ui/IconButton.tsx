import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
}

const IconButton: React.FC<IconButtonProps> = ({ icon, children, ...rest }) => {
  return (
    <button className="icon-button" {...rest}>
      {icon}
      {children && <span>{children}</span>}
    </button>
  );
};

export default IconButton;
