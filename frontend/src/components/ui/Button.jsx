import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost' | 'white' | 'dark'
  size = 'md', // 'sm' | 'md' | 'lg'
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  withArrow = false,
  className = '',
  icon: Icon,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none group select-none cursor-pointer';

  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-[#85CED1] hover:bg-[#6ec1c5] text-slate-950 shadow-sm hover:shadow-md hover:shadow-[#85CED1]/30 border border-transparent',
    secondary:
      'bg-[#85CED1]/20 hover:bg-[#85CED1]/35 text-slate-900 border border-[#85CED1]/60',
    amber:
      'bg-amber-500 hover:bg-amber-600 text-white shadow-sm hover:shadow-md border border-transparent',
    outline:
      'bg-white hover:bg-[#85CED1]/15 text-slate-900 border border-[#85CED1] hover:border-[#4fa6aa] shadow-xs',
    ghost:
      'bg-transparent hover:bg-[#85CED1]/15 text-slate-700 hover:text-slate-950 border border-transparent',
    white:
      'bg-white hover:bg-[#eef9f9] text-slate-950 shadow-sm border border-[#85CED1]/60 hover:border-[#85CED1] hover:shadow-md',
    dark: 'bg-[#164447] hover:bg-[#113436] text-white border border-[#246f73] shadow-sm',
  };

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      <span>{children}</span>
      {withArrow && !loading && (
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} target="_blank" rel="noopener noreferrer" {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={combinedClasses}
      {...props}
    >
      {content}
    </button>
  );
}
