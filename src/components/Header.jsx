import React from 'react';
import { PlayCircle, FileVideo, Upload, Info } from 'lucide-react';

export default function Header({ videoFile, onResetVideo, onToggleSidebar, isSidebarOpen }) {
  const formatFileSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <header className="header">
      <div className="logo-group">
        <div className="logo-icon">
          <PlayCircle size={24} />
        </div>
        <h1 className="logo-title">StreamPulse</h1>
      </div>

      {videoFile && (
        <div className="file-info-badge">
          <FileVideo size={16} className="file-icon" color="var(--accent-primary)" />
          <span className="file-name-text" title={videoFile.name}>
            {videoFile.name}
          </span>
          <span className="file-divider">•</span>
          <span className="file-size-text">{formatFileSize(videoFile.size)}</span>
        </div>
      )}

      {videoFile && (
        <div className="header-actions">
          <button
            className={`btn-metadata ${isSidebarOpen ? 'active' : ''}`}
            onClick={onToggleSidebar}
            title="View Video Metadata"
          >
            <Info size={16} />
            <span>Metadata</span>
          </button>

          <button className="btn-change-file" onClick={onResetVideo}>
            <Upload size={16} />
            <span>Open File</span>
          </button>
        </div>
      )}
    </header>
  );
}
