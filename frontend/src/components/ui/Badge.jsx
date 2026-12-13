import React from 'react';

export default function Badge({
  children,
  variant = 'sky',
  size = 'md',
  className = '',
  icon: Icon,
}) {
  const variantStyles = {
    sky: 'bg-sky-50 text-sky-700 border-sky-200/90',
    blue: 'bg-sky-50 text-sky-700 border-sky-200/90',
    teal: 'bg-sky-50 text-sky-700 border-sky-200/90',
    green: 'bg-sky-50 text-sky-700 border-sky-200/90',
    emerald: 'bg-sky-50 text-sky-700 border-sky-200/90',
    amber: 'bg-amber-50 text-amber-800 border-amber-200/90',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs font-semibold',
    lg: 'px-3.5 py-1.5 text-sm font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border tracking-wide uppercase font-medium ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.sky} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
}
