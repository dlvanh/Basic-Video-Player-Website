import React, { useState, useRef } from 'react';
import { UploadCloud, Film } from 'lucide-react';

export default function DropZone({ onFileSelect }) {
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndPassFile = (file) => {
    setErrorMsg('');
    if (!file) return;

    if (file.type.startsWith('video/') || file.name.match(/\.(mp4|webm|ogg|mov|mkv|avi)$/i)) {
      onFileSelect(file);
    } else {
      setErrorMsg('Please select a valid video file (.mp4, .webm, .mov, etc.)');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndPassFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndPassFile(e.target.files[0]);
    }
  };

  const onCardClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="dropzone-container">
      <div
        className={`dropzone-card ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onCardClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*,.mkv,.mov"
          className="file-input-hidden"
          onChange={handleChange}
        />

        <div className="dropzone-icon-wrapper">
          <UploadCloud size={36} />
        </div>

        <div>
          <h2 className="dropzone-heading">Drag and drop your video here</h2>
          <p className="dropzone-subtext">
            Drop your video file to start playing immediately in high quality.
          </p>
        </div>

        <button type="button" className="browse-btn-styled">
          Or Browse Local File
        </button>

        <p className="supported-formats">
          Supports MP4, WebM, MOV, OGG, MKV
        </p>

        {errorMsg && (
          <p style={{ color: 'var(--color-error, #ef4444)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            {errorMsg}
          </p>
        )}
      </div>
    </div>
  );
}
