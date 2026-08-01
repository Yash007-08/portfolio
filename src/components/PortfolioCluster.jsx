import React, { useState, useRef } from 'react';

// =========================================================================
// LOCAL ASSET CONFIGURATION
// =========================================================================
// ⚡ MANDATE: Update the 'src' values below to point to your actual local media.
// ⚡ All files should be placed inside `src/assets/reels/` and `src/assets/graphics/`.
// ⚡ Relative paths are used here so Vite can bundle them correctly.
// =========================================================================

// Import real media files
import reelTrading from '../assets/reels/TRADING REEL.mp4';
import reelEconomic from '../assets/reels/ECONOMIC REEL.mp4';
import reelFact from '../assets/reels/FACT REEL.mp4';
import reelShow from '../assets/reels/SHOW REEL.mp4';
import reelBeforeAfter from '../assets/reels/BEFORE-AFTER.mp4';
import reelSage from '../assets/reels/SAGE UNIVERSITY.mp4';
import reelTypography from '../assets/reels/typography reel.mp4';
import reelReNeet from '../assets/reels/RE NEET REEL.mp4';
import reelClient from '../assets/reels/CLIENT REEL.mp4';

// Import lightweight webp posters (extracted frame thumbnails ~30KB each)
import reelTradingPoster from '../assets/reels/TRADING REEL_poster.webp';
import reelEconomicPoster from '../assets/reels/ECONOMIC REEL_poster.webp';
import reelFactPoster from '../assets/reels/FACT REEL_poster.webp';
import reelShowPoster from '../assets/reels/SHOW REEL_poster.webp';
import reelBeforeAfterPoster from '../assets/reels/BEFORE-AFTER_poster.webp';
import reelSagePoster from '../assets/reels/SAGE UNIVERSITY_poster.webp';
import reelTypographyPoster from '../assets/reels/typography reel_poster.webp';
import reelReNeetPoster from '../assets/reels/RE NEET REEL_poster.webp';
import reelClientPoster from '../assets/reels/CLIENT REEL_poster.webp';

import poster1 from '../assets/graphics/ChatGPT Image May 12, 2026, 08_22_28 PM.png';
import cleanThumbnail from '../assets/graphics/clean thumbnail.png';
import poster2 from '../assets/graphics/auram 2.png';
import poster3 from '../assets/graphics/AURAM premium dates (5).png';
import poster4 from '../assets/graphics/banner.jpeg';
import poster5 from '../assets/graphics/FINALLL.jpg';
import poster6 from '../assets/graphics/Front.png';

// Video Shoot files
import vShoot1 from '../assets/graphics/IMG-20260518-WA0014.jpg';
import vShoot2 from '../assets/graphics/IMG-20260518-WA0015.jpg';
import vShoot3 from '../assets/graphics/IMG-20260518-WA0025.jpg';
import vShootVideo from '../assets/reels/VID-20260518-WA0011.mp4';
import vShootVideoPoster from '../assets/reels/VID-20260518-WA0011_poster.webp';

const reelsData = [
  {
    id: 1,
    title: 'TRADING REEL',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelTrading, 
    poster: reelTradingPoster,
    gridClass: 'bento-reel-1'
  },
  {
    id: 2,
    title: 'ECONOMIC REEL',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelEconomic,
    poster: reelEconomicPoster,
    gridClass: 'bento-reel-2'
  },
  {
    id: 3,
    title: 'FACT REEL',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelFact,
    poster: reelFactPoster,
    gridClass: 'bento-reel-3'
  },
  {
    id: 4,
    title: 'SHOW REEL',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelShow,
    poster: reelShowPoster,
    gridClass: 'bento-reel-4'
  },
  {
    id: 5,
    title: 'BEFORE-AFTER',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelBeforeAfter,
    poster: reelBeforeAfterPoster,
    gridClass: 'bento-reel-5'
  },
  {
    id: 6,
    title: 'SAGE UNIVERSITY',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelSage,
    poster: reelSagePoster,
    gridClass: 'bento-reel-6'
  },
  {
    id: 7,
    title: 'typography reel',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelTypography,
    poster: reelTypographyPoster,
    gridClass: 'bento-reel-7'
  },
  {
    id: 8,
    title: 'RE NEET REEL',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelReNeet,
    poster: reelReNeetPoster,
    gridClass: 'bento-reel-8'
  },
  {
    id: 9,
    title: 'CLIENT REEL',
    category: 'Shorts & Reels',
    type: 'video',
    src: reelClient,
    poster: reelClientPoster,
    gridClass: 'bento-reel-9'
  }
];

const postersData = [
  {
    id: 10,
    title: 'Poster',
    category: 'Graphic Posters',
    src: poster1,
    gridClass: 'bento-poster-1'
  },
  {
    id: 11,
    title: 'Thumbnail',
    category: 'Graphic Posters',
    src: cleanThumbnail,
    gridClass: 'bento-poster-2'
  },
  {
    id: 12,
    title: 'Auram Branding 1',
    category: 'Graphic Posters',
    src: poster2,
    gridClass: 'bento-poster-3'
  },
  {
    id: 13,
    title: 'Auram Branding 2',
    category: 'Graphic Posters',
    src: poster3,
    gridClass: 'bento-poster-4'
  },
  {
    id: 14,
    title: 'Campaign Banner',
    category: 'Graphic Posters',
    src: poster4,
    gridClass: 'bento-poster-5'
  },
  {
    id: 15,
    title: 'Final Art',
    category: 'Graphic Posters',
    src: poster5,
    gridClass: 'bento-poster-6'
  },
  {
    id: 16,
    title: 'Front Concept',
    category: 'Graphic Posters',
    src: poster6,
    gridClass: 'bento-poster-7'
  }
];

const videoShootData = [
  {
    id: 17,
    title: 'Behind the Scenes 1',
    category: 'Video Shoot',
    src: vShoot1,
    gridClass: 'bento-poster-1'
  },
  {
    id: 18,
    title: 'Behind the Scenes 2',
    category: 'Video Shoot',
    src: vShoot2,
    gridClass: 'bento-poster-2'
  },
  {
    id: 19,
    title: 'Behind the Scenes 3',
    category: 'Video Shoot',
    src: vShoot3,
    gridClass: 'bento-poster-3'
  },
  {
    id: 20,
    title: 'Shoot Highlight Reel',
    category: 'Video Shoot',
    type: 'video',
    src: vShootVideo,
    poster: vShootVideoPoster,
    gridClass: 'bento-reel-1'
  }
];

// Combine all items for filtering
const allPortfolioItems = [...reelsData, ...postersData, ...videoShootData];

// Component for Intelligent Lazy-Loaded Hover Video with Audio
const HoverVideo = ({ src, poster, title, soundEnabled, toggleSound, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const handleVideoRef = (node) => {
    videoRef.current = node;
    if (node) {
      node.muted = !soundEnabled;
      node.volume = 1.0;
      node.play().catch(() => {
        // Fallback to muted if browser blocks unmuted hover before user gesture
        node.muted = true;
        node.play().catch(() => {});
      });
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = !soundEnabled;
      videoRef.current.volume = 1.0;
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play().catch(() => {});
        }
      });
    }
  };

  return (
    <div 
      className="bento-media-container cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{ position: 'relative', width: '100%', height: '100%', minHeight: '100%' }}
    >
      <button 
        type="button"
        className="sound-toggle-badge"
        onClick={(e) => {
          e.stopPropagation();
          toggleSound();
        }}
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 10,
          background: 'rgba(0, 0, 0, 0.75)',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '6px 12px',
          fontSize: '0.8rem',
          fontWeight: '600',
          cursor: 'pointer',
          backdropFilter: 'blur(4px)',
          transition: 'all 0.2s ease'
        }}
      >
        {soundEnabled ? '🔊 Sound Enabled' : '🔇 Click to Enable Audio'}
      </button>

      <img
        src={poster}
        alt={title || "Video Thumbnail"}
        className="bento-media"
        loading="lazy"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: isHovered ? 0 : 1,
          transition: 'opacity 0.2s ease',
          zIndex: 1
        }}
      />
      {isHovered && (
        <video
          ref={handleVideoRef}
          className="bento-media"
          src={src}
          playsInline
          loop
          preload="auto"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 2
          }}
        />
      )}
    </div>
  );
};

// Lightbox Video Player with Guaranteed Audio Playback
const LightboxVideo = ({ src }) => {
  const videoRef = useRef(null);

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1.0;
      videoRef.current.play().catch((e) => console.log('Audio autoplay:', e));
    }
  }, [src]);

  return (
    <video 
      ref={videoRef}
      src={src} 
      controls 
      autoPlay 
      playsInline
      className="lightbox-image" 
      style={{ maxHeight: '85vh', maxWidth: '90vw' }}
    />
  );
};

export const PortfolioCluster = () => {
  const [filter, setFilter] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Enable audio context automatically on user click or touch anywhere on page
  React.useEffect(() => {
    const handleGesture = () => {
      setSoundEnabled(true);
    };
    window.addEventListener('click', handleGesture, { passive: true });
    window.addEventListener('pointerdown', handleGesture, { passive: true });
    return () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('pointerdown', handleGesture);
    };
  }, []);

  const toggleSound = () => {
    setSoundEnabled(prev => !prev);
  };

  const filters = ['All', 'Shorts & Reels', 'Graphic Posters', 'Video Shoot'];
  
  const filteredItems = allPortfolioItems.filter(item => {
    if (filter === 'All' || filter === 'Shorts & Reels') {
      return item.category === 'Shorts & Reels';
    }
    return item.category === filter;
  });

  return (
    <section className="portfolio-section" id="portfolio">
      <h2 className="section-title">
        Selected <span className="accent-gradient-text">Case Studies</span>
      </h2>
      
      <div className="portfolio-filter">
        {filters.map(f => (
          <button 
            key={f} 
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="kinetic-bento-cluster">
        {filteredItems.map(item => (
          <div key={item.id} className={`bento-item glass-panel ${item.gridClass}`}>
            {item.type === 'video' ? (
              <HoverVideo 
                src={item.src} 
                poster={item.poster} 
                title={item.title}
                soundEnabled={soundEnabled}
                toggleSound={toggleSound}
                onClick={() => setSelectedMedia({ type: 'video', src: item.src, title: item.title })}
              />
            ) : (
              <img 
                src={item.src} 
                alt={item.title} 
                className="bento-media cursor-zoom-in" 
                onClick={() => setSelectedMedia({ type: 'image', src: item.src, title: item.title })}
              />
            )}
            <div className="bento-content">
              <span className="bento-badge">{item.category}</span>
              <h3 className="bento-title">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {selectedMedia && (
        <div className="lightbox-modal" onClick={() => setSelectedMedia(null)}>
          <button className="lightbox-close" onClick={(e) => { e.stopPropagation(); setSelectedMedia(null); }}>&times;</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            {selectedMedia.type === 'video' ? (
              <LightboxVideo src={selectedMedia.src} />
            ) : (
              <img src={selectedMedia.src} alt={selectedMedia.title || "Expanded view"} className="lightbox-image" />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
