import React from 'react';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgColor?: string;
}

export default function SectionWrapper({ children, className = '', id, bgColor = '' }: SectionWrapperProps) {
  return (
    <section id={id} className={`py-20 lg:py-24 overflow-hidden ${bgColor} ${className}`}>
      {children}
    </section>
  );
}
