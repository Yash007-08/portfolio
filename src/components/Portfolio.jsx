import React, { useRef } from 'react';
import './Portfolio.css';

// ==========================================
// 📂 LOCAL ASSET DIRECTORY MAPPING
// To upload your work, simply place your video/image files in:
//   - src/assets/video/
//   - src/assets/images/
// Then change the strings below to match your filenames!
// ==========================================
// Example: const REEL_VIDEO_PATH = '/src/assets/video/my_reel.mp4';
const REEL_VIDEO_PATH = ''; // Leave blank for placeholder, or insert string
const THUMBNAIL_IMAGE_PATH = ''; // e.g. '/src/assets/images/thumbnail.png'
const SCRIPT_IMAGE_PATH = ''; // e.g. '/src/assets/images/script_doc.png'

export const Portfolio = () => {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current && REEL_VIDEO_PATH) {
      videoRef.current.play().catch(e => console.log('Autoplay prevented:', e));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-header">
        <h2 className="section-title">Selected Works</h2>
        <div className="portfolio-filters">
          <button className="filter-btn active">All</button>
          <button className="filter-btn">Shorts & Reels</button>
          <button className="filter-btn">Copywriting</button>
          <button className="filter-btn">Thumbnails / Graphics</button>
          <button className="filter-btn">Scripts & Hooks</button>
        </div>
      </div>
      
      <div className="bento-grid">
        {/* Bento Grid Item 1: Double-Height Column (Vertical 9:16) */}
        <div 
          className="bento-item bento-tall glass-panel"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="bento-media-container">
            {REEL_VIDEO_PATH ? (
              <video 
                ref={videoRef}
                src={REEL_VIDEO_PATH} 
                className="bento-media" 
                loop 
                muted 
                playsInline 
                preload="metadata"
                style={{ transform: 'translate3d(0,0,0)' }} // Hardware acceleration
              />
            ) : (
              <div className="placeholder-media vertical">
                <span className="placeholder-text">9:16 Video Asset</span>
                <span className="placeholder-sub">./assets/video/</span>
              </div>
            )}
          </div>
          <div className="bento-overlay">
            <span className="bento-badge">Shorts & Reels</span>
            <h3 className="bento-title">High-Retention Reel</h3>
          </div>
        </div>

        {/* Bento Grid Item 2: Standard Box (Horizontal 16:9) */}
        <div className="bento-item bento-standard glass-panel">
          <div className="bento-media-container">
            {THUMBNAIL_IMAGE_PATH ? (
              <img 
                src={THUMBNAIL_IMAGE_PATH} 
                alt="Thumbnail Design" 
                className="bento-media"
                style={{ transform: 'translate3d(0,0,0)' }}
              />
            ) : (
              <div className="placeholder-media horizontal">
                <span className="placeholder-text">16:9 Graphic Asset</span>
                <span className="placeholder-sub">./assets/images/</span>
              </div>
            )}
          </div>
          <div className="bento-overlay">
            <span className="bento-badge">Thumbnails / Graphics</span>
            <h3 className="bento-title">High-CTR Thumbnail</h3>
          </div>
        </div>

        {/* Bento Grid Item 3: Horizontal Wide-Box (Copywriting/Script) */}
        <div className="bento-item bento-wide glass-panel">
          <div className="bento-media-container text-focus">
             {SCRIPT_IMAGE_PATH ? (
              <img 
                src={SCRIPT_IMAGE_PATH} 
                alt="Script Design" 
                className="bento-media"
                style={{ transform: 'translate3d(0,0,0)' }}
              />
            ) : (
              <div className="script-placeholder">
                <div className="script-line title"></div>
                <div className="script-line"></div>
                <div className="script-line short"></div>
                <div className="script-line"></div>
                <div className="script-line medium"></div>
              </div>
            )}
          </div>
          <div className="bento-overlay">
            <span className="bento-badge">Copywriting</span>
            <h3 className="bento-title">Viral Hook Strategy</h3>
          </div>
        </div>

      </div>
    </section>
  );
};
