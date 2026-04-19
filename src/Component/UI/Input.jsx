import React from 'react';

const Input = ({ label, placeholder, type = "text", ...props }) => {
  return (
    <div className="w-full text-left">
      {label && (
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-gray-50/50 border border-gray-100 rounded-lg p-4 text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-slate-200 transition-all duration-200"
        {...props}
      />
    </div>
  );
};

export default Input;