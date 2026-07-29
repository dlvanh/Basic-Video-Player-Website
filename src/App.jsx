import React, { useState } from 'react';
import Header from './components/Header';
import DropZone from './components/DropZone';
import VideoPlayer from './components/VideoPlayer';

export default function App() {
  const [videoFile, setVideoFile] = useState(null);

  const handleFileSelect = (file) => {
    setVideoFile(file);
  };

  const handleResetVideo = () => {
    setVideoFile(null);
  };

  return (
    <div className="app-container">
      <Header videoFile={videoFile} onResetVideo={handleResetVideo} />

      <main className="main-content">
        {!videoFile ? (
          <DropZone onFileSelect={handleFileSelect} />
        ) : (
          <VideoPlayer videoFile={videoFile} />
        )}
      </main>

      <footer className="footer">
        <p>StreamPulse Video Player — Drag & Drop Web Media Player</p>
      </footer>
    </div>
  );
}
