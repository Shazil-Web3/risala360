import React from 'react';
import Badge from './Badge';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  className = '',
  titleClassName = '',
  badgeVariant = 'blue',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`mb-12 md:mb-16 ${isCentered ? 'text-center max-w-4xl mx-auto' : 'max-w-3xl'} ${className}`}>
      {badge && (
        <div className={`mb-4 flex ${isCentered ? 'justify-center' : 'justify-start'}`}>
          <Badge variant={badgeVariant} size="md">{badge}</Badge>
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.18] ${titleClassName}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg sm:text-xl text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
