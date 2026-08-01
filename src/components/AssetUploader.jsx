import React, { useCallback } from 'react';
import { Upload } from 'lucide-react';
import './AssetUploader.css';

export const AssetUploader = ({ onUpload }) => {
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, [onUpload]);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    processFiles(files);
  };

  const processFiles = (files) => {
    const newItems = files.map(file => {
      const url = URL.createObjectURL(file);
      const isVideo = file.type.startsWith('video/');
      return {
        id: Date.now() + Math.random(),
        type: isVideo ? 'video' : 'image',
        src: url,
        thumbnail: '',
        category: isVideo ? 'Shorts & Reels' : 'Thumbnails / Graphics',
        title: file.name
      };
    });
    if (newItems.length > 0) {
      onUpload(newItems);
    }
  };

  return (
    <section className="uploader-section">
      <div 
        className="upload-dropzone glass-panel"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <Upload size={48} color="#D4AF37" className="upload-icon" />
        <h3 className="upload-title">Local Workspace Bridge</h3>
        <p className="upload-desc">Drag & drop raw .mp4 or .png files here to dynamically inject them into the portfolio layout.</p>
        
        <input 
          type="file" 
          id="file-upload" 
          multiple 
          accept="video/mp4, video/webm, image/png, image/jpeg" 
          onChange={handleFileInput}
          style={{ display: 'none' }}
        />
        <label htmlFor="file-upload" className="btn btn-outline" style={{ marginTop: '16px' }}>
          Browse Local Files
        </label>
      </div>
    </section>
  );
};
