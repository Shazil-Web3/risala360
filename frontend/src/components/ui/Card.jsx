import React from 'react';

export default function Card({
  children,
  className = '',
  hover = true,
  variant = 'default', // 'default' | 'glass' | 'flat' | 'gradient-border'
  ...props
}) {
  const baseClasses = "rounded-2xl transition-all duration-300 relative";
  
  const variantClasses = {
    default: "bg-white border border-slate-200/80 shadow-sm",
    glass: "bg-white/80 backdrop-blur-md border border-slate-200/70 shadow-sm",
    flat: "bg-slate-50/80 border border-slate-200/60",
    'gradient-border': "bg-white border border-[#85CED1]/60 shadow-sm before:absolute before:inset-0 before:p-[1px] before:rounded-2xl before:bg-gradient-to-r before:from-[#85CED1] before:to-[#4fa6aa] before:-z-10",
  };

  const hoverClasses = hover
    ? "hover:-translate-y-1 hover:shadow-xl hover:shadow-[#85CED1]/20 hover:border-[#85CED1]"
    : "";

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.default} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
