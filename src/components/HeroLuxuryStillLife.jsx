import React from 'react';
import heroBeautyAnimation from '../assets/hero-beauty-animation.mov';

export default function HeroLuxuryStillLife() {
  return (
    <div className="luxury-still-life hero-video-frame" aria-label="高端美妆动态主视觉">
      <video
        className="hero-beauty-video"
        src={heroBeautyAnimation}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}
