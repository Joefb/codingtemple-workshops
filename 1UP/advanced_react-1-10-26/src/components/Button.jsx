import React from 'react';

const variantClass = {
  primary: 'bg-blue-500 text-white hover:bg-blue-600',
  secondary: 'bg-gray-500 text-white hover:bg-gray-600',
  danger: 'bg-red-500 text-white hover:bg-red-600',
}

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  ...props
}) => {

  return (
    <button
      className={`m-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400
        ${variantClass[variant] ?? variantClass.primary} ${className}`}
      onClick={onClick} {...props}
    >

      {children}
    </button >
  );
}

export default Button;
