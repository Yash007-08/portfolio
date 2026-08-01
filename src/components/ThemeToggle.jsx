import React, { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';
import './ThemeToggle.css';

const themes = [
  { id: 'theme-1', name: 'Liquid Obsidian', accent: '#0052FF' },
  { id: 'theme-2', name: 'Luxury Brass & Velvet', accent: '#D4AF37' },
  { id: 'theme-3', name: 'Ghostly Aurora', accent: '#8B5CF6' },
  { id: 'theme-4', name: 'Industrial Titanium', accent: '#A1A1AA' },
  { id: 'theme-5', name: 'Earthy Sage', accent: '#10B981' },
  { id: 'theme-6', name: 'Monolithic Clay', accent: '#D1D5DB' },
  { id: 'theme-7', name: 'Monochrome Alabaster', accent: '#111827' },
  { id: 'theme-8', name: 'Cyber Copper', accent: '#F59E0B' },
  { id: 'theme-9', name: 'Quantum Deep Blue', accent: '#3B82F6' },
  { id: 'theme-10', name: 'Minimalist Sand', accent: '#E5E7EB' },
];

export const ThemeToggle = ({ onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(themes[1]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme.id);
    if (onThemeChange) {
      onThemeChange(currentTheme.accent);
    }
  }, [currentTheme, onThemeChange]);

  return (
    <div className="theme-toggle-container">
      <button 
        className="theme-toggle-btn glass-panel" 
        onClick={() => setIsOpen(!isOpen)}
        title="Toggle Theme"
      >
        <Palette size={20} color="var(--color-text-strong)" />
      </button>
      
      {isOpen && (
        <div className="theme-dropdown glass-panel">
          <div className="theme-dropdown-header">Select Theme</div>
          {themes.map(theme => (
            <button
              key={theme.id}
              className={`theme-option ${currentTheme.id === theme.id ? 'active' : ''}`}
              onClick={() => {
                setCurrentTheme(theme);
                setIsOpen(false);
              }}
            >
              <span 
                className="theme-color-dot" 
                style={{ backgroundColor: theme.accent }}
              ></span>
              {theme.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
