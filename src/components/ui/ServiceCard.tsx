'use client';

import { useState, useRef, MouseEvent } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  bgImage: string;
  /**
   * If true, applies the shimmer-premium CSS effect over the card.
   */
  shimmer?: boolean;
}

export default function ServiceCard({ title, description, bgImage, shimmer = false }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState({});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation based on cursor position relative to center
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    setTransformStyle({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`
    });
  };

  const handleMouseLeave = () => {
    // Reset transformation when mouse leaves
    setTransformStyle({
      transform: `perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)`
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transformStyle}
      className={`service-card group relative aspect-[3/4] bg-surface-container-low overflow-hidden rounded-sm cursor-pointer ${shimmer ? 'shimmer-premium' : ''}`}
    >
      <div 
        className="parallax-bg absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700" 
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="service-card-inner absolute bottom-0 left-0 p-8">
        <h3 className="font-headline text-2xl text-white mb-2">{title}</h3>
        <p className="font-body text-white/70 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          {description}
        </p>
      </div>
    </div>
  );
}
