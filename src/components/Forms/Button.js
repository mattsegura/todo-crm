import React from 'react';

const variants = {
  primary: 'border-white text-white hover:bg-white hover:text-black',
  secondary: 'border-gray-700 text-gray-400 hover:border-white hover:text-white hover:bg-white/5',
  danger: 'border-red-900 text-red-500 hover:border-red-500 hover:bg-red-900/20',
  success: 'border-green-900 text-green-500 hover:border-green-500 hover:bg-green-900/20',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`font-mono border-2 transition-all duration-300 active:scale-95 tracking-wider
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent
                  ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
