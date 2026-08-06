import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  Volume1,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  Info,
  Gauge,
  Check,
  SlidersHorizontal,
} from 'lucide-react';

export default function VideoPlayer({ videoFile, onMetadataLoaded, onToggleSidebar, isSidebarOpen }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const speedMenuRef = useRef(null);
  const qualityMenuRef = useRef(null);

  const [srcUrl, setSrcUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isSpeedMenuOpen, setIsSpeedMenuOpen] = useState(false);
  const [quality, setQuality] = useState('1080p');
  const [isQualityMenuOpen, setIsQualityMenuOpen] = useState(false);
  const [qualityToast, setQualityToast] = useState('');
  const controlsTimeoutRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  const speedOptions = [0.25, 0.5, 1, 1.5, 2];
  const qualityOptions = ['1080p', '720p', '480p', '360p'];

  // Generate blob URL for the video file
  useEffect(() => {
    if (!videoFile) return;
    const url = URL.createObjectURL(videoFile);
    setSrcUrl(url);
    setIsPlaying(false);
    setCurrentTime(0);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [videoFile]);

  // Sync playback rate with video element whenever playbackSpeed or srcUrl changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, srcUrl]);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (speedMenuRef.current && !speedMenuRef.current.contains(e.target)) {
        setIsSpeedMenuOpen(false);
      }
      if (qualityMenuRef.current && !qualityMenuRef.current.contains(e.target)) {
        setIsQualityMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Play/Pause toggle
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
  };

  // Video event handlers
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const dur = videoRef.current.duration;
      const w = videoRef.current.videoWidth;
      const h = videoRef.current.videoHeight;
      const hasAud =
        videoRef.current.mozHasAudio ||
        Boolean(videoRef.current.webkitAudioDecodedByteCount) ||
        Boolean(videoRef.current.audioTracks && videoRef.current.audioTracks.length > 0) ||
        true;

      setDuration(dur);
      videoRef.current.playbackRate = playbackSpeed;
      if (onMetadataLoaded) {
        onMetadataLoaded({
          videoWidth: w,
          videoHeight: h,
          duration: dur,
          hasAudio: hasAud,
        });
      }
    }
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Volume Handlers
  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
    }
    setIsMuted(newVol === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      setIsMuted(false);
      if (volume === 0) setVolume(0.5);
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setIsSpeedMenuOpen(false);
  };

  const handleQualityChange = (selectedQuality) => {
    setQuality(selectedQuality);
    setIsQualityMenuOpen(false);

    setQualityToast(`Quality set to ${selectedQuality}`);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setQualityToast('');
    }, 2200);
  };

  // Skip forward / backward
  const skipTime = (seconds) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.min(
      Math.max(videoRef.current.currentTime + seconds, 0),
      duration
    );
  };

  // Fullscreen Handler
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => { });
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => { });
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Format time mm:ss or hh:mm:ss
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '00:00';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    const pad = (num) => String(num).padStart(2, '0');

    if (hrs > 0) {
      return `${hrs}:${pad(mins)}:${pad(secs)}`;
    }
    return `${pad(mins)}:${pad(secs)}`;
  };

  // Auto-hide controls overlay
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);

    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        if (!isSpeedMenuOpen && !isQualityMenuOpen) {
          setShowControls(false);
        }
      }, 3000);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input
      if (['INPUT', 'TEXTAREA', 'BUTTON'].includes(document.activeElement.tagName)) return;

      switch (e.code) {
        case 'Space':
        case 'KeyK':
          e.preventDefault();
          togglePlay();
          break;
        case 'KeyM':
          e.preventDefault();
          toggleMute();
          break;
        case 'KeyF':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          skipTime(-5);
          break;
        case 'ArrowRight':
          e.preventDefault();
          skipTime(5);
          break;
        case 'KeyI':
          e.preventDefault();
          if (onToggleSidebar) onToggleSidebar();
          break;
        case 'Escape':
          if (isSpeedMenuOpen) {
            setIsSpeedMenuOpen(false);
          }
          if (isQualityMenuOpen) {
            setIsQualityMenuOpen(false);
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolume((prev) => {
            const v = Math.min(prev + 0.1, 1);
            if (videoRef.current) videoRef.current.volume = v;
            return v;
          });
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolume((prev) => {
            const v = Math.max(prev - 0.1, 0);
            if (videoRef.current) videoRef.current.volume = v;
            return v;
          });
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isMuted, duration, isSpeedMenuOpen, isQualityMenuOpen]);

  // Volume icon logic
  const renderVolumeIcon = () => {
    if (isMuted || volume === 0) return <VolumeX size={20} />;
    if (volume < 0.5) return <Volume1 size={20} />;
    return <Volume2 size={20} />;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className={`player-wrapper ${!isPlaying ? 'paused' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && !isSpeedMenuOpen && !isQualityMenuOpen && setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={srcUrl}
        className="video-element"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
        autoPlay
      />

      {/* Quality Toast Overlay */}
      {qualityToast && (
        <div className="quality-toast-overlay">
          <span>{qualityToast}</span>
        </div>
      )}

      {/* Center Big Play Button */}
      <button className="center-play-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
        {isPlaying ? <Pause size={36} fill="white" /> : <Play size={36} fill="white" style={{ marginLeft: 4 }} />}
      </button>

      {/* Controls Overlay */}
      <div className={`controls-overlay ${showControls || isSpeedMenuOpen || isQualityMenuOpen ? 'visible' : ''}`}>
        {/* Top bar info */}
        <div className="top-bar-overlay">
          <span className="video-title-text" title={videoFile?.name}>
            {videoFile?.name}
          </span>
          <button
            className={`icon-btn ${isSidebarOpen ? 'active' : ''}`}
            onClick={onToggleSidebar}
            title="Video Metadata (I)"
          >
            <Info size={18} />
          </button>
        </div>

        {/* Bottom controls bar */}
        <div className="bottom-bar-controls">
          {/* Progress / Seek bar */}
          <div className="progress-container">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              className="progress-input"
            />
          </div>

          {/* Controls Row */}
          <div className="controls-row">
            <div className="controls-left">
              <button className="icon-btn" onClick={togglePlay} title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}>
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>

              <button className="icon-btn" onClick={() => skipTime(-5)} title="Rewind 5s (←)">
                <RotateCcw size={18} />
              </button>

              <button className="icon-btn" onClick={() => skipTime(5)} title="Forward 5s (→)">
                <RotateCw size={18} />
              </button>

              {/* Volume Controls */}
              <div className="volume-group">
                <button className="icon-btn" onClick={toggleMute} title={isMuted ? 'Unmute (M)' : 'Mute (M)'}>
                  {renderVolumeIcon()}
                </button>
                <div className="volume-slider-wrapper">
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="volume-slider"
                  />
                </div>
              </div>

              {/* Time Display */}
              <span className="time-display">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="controls-right">
              {/* Playback Speed Control */}
              <div className="speed-control-container" ref={speedMenuRef}>
                <button
                  className={`icon-btn speed-btn ${isSpeedMenuOpen ? 'active' : ''}`}
                  onClick={() => {
                    setIsSpeedMenuOpen((prev) => !prev);
                    setIsQualityMenuOpen(false);
                  }}
                  title="Playback Speed"
                  aria-label="Playback Speed"
                >
                  <Gauge size={18} />
                  <span className="speed-badge">{playbackSpeed}x</span>
                </button>

                {isSpeedMenuOpen && (
                  <div className="speed-menu">
                    <div className="speed-menu-header">Playback Speed</div>
                    {speedOptions.map((speed) => (
                      <button
                        key={speed}
                        className={`speed-option ${playbackSpeed === speed ? 'active' : ''}`}
                        onClick={() => handleSpeedChange(speed)}
                      >
                        <span>{speed === 1 ? '1x (Normal)' : `${speed}x`}</span>
                        {playbackSpeed === speed && <Check size={14} className="speed-check-icon" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Video Quality Control */}
              <div className="speed-control-container" ref={qualityMenuRef}>
                <button
                  className={`icon-btn speed-btn ${isQualityMenuOpen ? 'active' : ''}`}
                  onClick={() => {
                    setIsQualityMenuOpen((prev) => !prev);
                    setIsSpeedMenuOpen(false);
                  }}
                  title="Video Quality"
                  aria-label="Video Quality"
                >
                  <SlidersHorizontal size={18} />
                  <span className="speed-badge">{quality}</span>
                </button>

                {isQualityMenuOpen && (
                  <div className="speed-menu">
                    <div className="speed-menu-header">Quality</div>
                    {qualityOptions.map((q) => (
                      <button
                        key={q}
                        className={`speed-option ${quality === q ? 'active' : ''}`}
                        onClick={() => handleQualityChange(q)}
                      >
                        <span>{q}</span>
                        {quality === q && <Check size={14} className="speed-check-icon" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button className="icon-btn" onClick={toggleFullscreen} title="Fullscreen (F)">
                {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
