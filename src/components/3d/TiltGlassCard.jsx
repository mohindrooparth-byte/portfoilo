import React, { useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function TiltGlassCard({ children, className = '', onClick }) {
  const cardRef = useRef(null);
  const { enable3D, enableMouseInteraction, reducedMotion, playHover } = useTheme();
  const [style, setStyle] = useState({});
  const [glare, setGlare] = useState({ opacity: 0, x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!enable3D || !enableMouseInteraction || reducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // max 10 deg tilt
    const rotateY = ((x - centerX) / centerX) * 10;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    });

    setGlare({
      opacity: 0.15,
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100
    });
  };

  const handleMouseLeave = () => {
    if (!enable3D || !enableMouseInteraction || reducedMotion) return;
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-out'
    });
    setGlare(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={playHover}
      onClick={onClick}
      style={style}
      className={`relative preserve-3d transition-shadow duration-300 ${className}`}
    >
      {/* Specular Glare overlay */}
      {enable3D && enableMouseInteraction && !reducedMotion && (
        <div 
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 z-10"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.45) 0%, transparent 60%)`
          }}
        />
      )}
      {children}
    </div>
  );
}
