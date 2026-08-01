import React, { useState, useEffect } from 'react';

export const EditableText = ({ id, defaultText, as: Component = 'span', className = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(defaultText);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(`editable_${id}`);
    if (saved) {
      setText(saved);
    }
  }, [id]);

  const handleBlur = () => {
    setIsEditing(false);
    localStorage.setItem(`editable_${id}`, text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleBlur();
    }
  };

  if (isEditing) {
    return (
      <div className={`editable-text-wrapper ${className}`} style={{ display: Component === 'span' ? 'inline-block' : 'block' }}>
        <input
          autoFocus
          className="editable-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
      </div>
    );
  }

  return (
    <Component 
      className={`editable-text-wrapper ${className}`} 
      onClick={() => setIsEditing(true)}
      style={{ cursor: 'pointer', display: Component === 'span' ? 'inline-block' : 'block' }}
    >
      {text}
    </Component>
  );
};
