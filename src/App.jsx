import React, { useState } from 'react';
import Header from './components/Header';
import DropZone from './components/DropZone';
import VideoPlayer from './components/VideoPlayer';
import MetadataSidebar from './components/MetadataSidebar';

export default function App() {
  const [videoFile, setVideoFile] = useState(null);
  const [videoMetadata, setVideoMetadata] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleFileSelect = (file) => {
    setVideoFile(file);
    setVideoMetadata(null);
  };

  const handleResetVideo = () => {
    setVideoFile(null);
    setVideoMetadata(null);
    setIsSidebarOpen(false);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="app-container">
      <Header
        videoFile={videoFile}
        onResetVideo={handleResetVideo}
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />

      <main className="main-content">
        {!videoFile ? (
          <DropZone onFileSelect={handleFileSelect} />
        ) : (
          <VideoPlayer
            videoFile={videoFile}
            onMetadataLoaded={setVideoMetadata}
            onToggleSidebar={handleToggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />
        )}
      </main>

      <MetadataSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        videoFile={videoFile}
        videoMetadata={videoMetadata}
      />

      <footer className="footer">
        <p>StreamPulse Video Player — Drag & Drop Web Media Player</p>
      </footer>
    </div>
  );
}
