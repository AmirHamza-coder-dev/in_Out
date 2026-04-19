import React from 'react';

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  
  const variants = {
    primary: "bg-[#0F172A] text-white hover:bg-black font-bold uppercase tracking-[2px]",
    outline: "bg-white text-gray-400 border border-gray-100 hover:border-gray-200 font-bold uppercase tracking-tight",
  };

  return (
    <button
      className={`w-full cursor-pointer py-3 px-6 rounded-md text-[12px]  transition-all active:scale-[0.98] duration-200 shadow-sm ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;