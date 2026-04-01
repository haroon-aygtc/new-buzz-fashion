import React from 'react';

interface SectionHeaderProps {
  label?: string;
  title: React.ReactNode;
  gradientText?: React.ReactNode;
  postTitle?: React.ReactNode;
  align?: 'left' | 'center';
  lightText?: boolean;
  gradientNotItalic?: boolean;
}

export default function SectionHeader({
  label,
  title,
  gradientText,
  postTitle,
  align = 'left',
  lightText = false,
  gradientNotItalic = false
}: SectionHeaderProps) {
  return (
    <div className={`mb-8 lg:mb-12 ${align === 'center' ? 'text-center mx-auto' : 'text-left max-w-4xl'}`}>
      {label && (
        <span className="inline-block font-label text-[11px] uppercase tracking-[0.5em] font-bold text-primary mb-6">
          {label}
        </span>
      )}
      <h2 className={`font-headline text-5xl md:text-6xl lg:text-7xl ${lightText ? 'text-surface-container-low' : 'text-on-surface'} tracking-tighter italic leading-[1.1]`}>
        {title}
        {gradientText && (
          <span className={`animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-container to-primary ${gradientNotItalic ? 'not-italic' : ''}`}>
            {gradientText}
          </span>
        )}
        {postTitle && postTitle}
      </h2>
    </div>
  );
}
