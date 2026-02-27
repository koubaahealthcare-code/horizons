import React from 'react';

const HeroVideoBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40 z-10" />
      
      {/* Video element */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
        poster="https://horizons-cdn.hostinger.com/3512f80e-e061-4a26-bff1-b847869dd671/whatsapp-image-2026-02-01-at-17.05.30-fFe4O.jpeg"
      >
        {/* Mobile source (lower resolution) */}
        <source 
          src="https://videos.pexels.com/video-files/3571937/3571937-sd_640_360_25fps.mp4" 
          type="video/mp4" 
          media="(max-width: 768px)" 
        />
        {/* Desktop source (HD) */}
        <source 
          src="https://videos.pexels.com/video-files/3571937/3571937-hd_1280_720_25fps.mp4" 
          type="video/mp4" 
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default HeroVideoBackground;