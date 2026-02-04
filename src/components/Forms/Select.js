import React from 'react';

export function Select({ 
  label, 
  value, 
  onChange, 
  options = [],
  required = false,
  disabled = false,
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block font-mono text-xs text-gray-500 mb-2">
          {'>'} {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full px-4 py-3 bg-black border-2 border-gray-700 text-white font-mono 
                   focus:border-white focus:outline-none transition-all duration-300
                   hover:border-gray-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
