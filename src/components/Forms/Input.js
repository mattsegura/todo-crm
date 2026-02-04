import React, { useState } from 'react';

export function Input({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  type = 'text',
  required = false,
  disabled = false,
  error = null,
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="mb-4">
      {label && (
        <label className="block font-mono text-xs text-gray-500 mb-2">
          {'>'} {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className={`relative border-2 transition-all duration-300 ${
        error 
          ? 'border-red-700' 
          : isFocused 
            ? 'border-white shadow-glow' 
            : 'border-gray-700 hover:border-gray-600'
      } ${disabled ? 'opacity-50' : ''}`}>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full px-4 py-3 bg-transparent font-mono text-white placeholder:text-gray-600 
                     focus:outline-none tracking-wide disabled:cursor-not-allowed"
        />
      </div>
      {error && (
        <p className="mt-1 font-mono text-xs text-red-500">> ERROR: {error}</p>
      )}
    </div>
  );
}

export default Input;
