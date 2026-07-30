import React, { useState } from 'react';
import {
  X,
  FileText,
  Video,
  HardDrive,
  Clock,
  Maximize2,
  Calendar,
  Film,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Zap,
  Frame
} from 'lucide-react';

export default function MetadataSidebar({ isOpen, onClose, videoFile, videoMetadata }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !videoFile) return null;

  // Helper functions
  const formatFileSizeDetailed = (bytes) => {
    if (!bytes && bytes !== 0) return 'Unknown';
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB (${bytes.toLocaleString()} bytes)`;
    }
    if (bytes < 1024 * 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB (${bytes.toLocaleString()} bytes)`;
    }
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB (${bytes.toLocaleString()} bytes)`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    return new Date(timestamp).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'medium',
    });
  };

  const formatDurationDetailed = (seconds) => {
    if (seconds === undefined || seconds === null || isNaN(seconds)) return 'Loading...';
    const totalSecs = Math.floor(seconds);
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const pad = (n) => String(n).padStart(2, '0');
    let timeStr = `${pad(mins)}:${pad(secs)}`;
    if (hrs > 0) {
      timeStr = `${hrs}:${pad(mins)}:${pad(secs)}`;
    }
    return `${timeStr} (${totalSecs} seconds)`;
  };

  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const getAspectRatio = (w, h) => {
    if (!w || !h) return 'Unknown';
    const divisor = gcd(w, h);
    const aspectW = w / divisor;
    const aspectH = h / divisor;
    const decimalRatio = (w / h).toFixed(2);
    if (decimalRatio === '1.78') return '16:9';
    if (decimalRatio === '1.33') return '4:3';
    if (decimalRatio === '2.33' || decimalRatio === '2.35' || decimalRatio === '2.39') return '21:9';
    if (decimalRatio === '1.00') return '1:1';
    if (decimalRatio === '0.56') return '9:16';
    return `${aspectW}:${aspectH}`;
  };

  const getResolutionQuality = (h) => {
    if (!h) return null;
    if (h >= 2160) return { label: '4K Ultra HD', color: '#a855f7' };
    if (h >= 1440) return { label: '1440p QHD', color: '#3b82f6' };
    if (h >= 1080) return { label: '1080p Full HD', color: '#10b981' };
    if (h >= 720) return { label: '720p HD', color: '#f59e0b' };
    return { label: `${h}p SD`, color: '#64748b' };
  };

  const getEstimatedBitrate = (sizeInBytes, durationInSeconds) => {
    if (!sizeInBytes || !durationInSeconds || durationInSeconds <= 0) return 'Unknown';
    const totalBits = sizeInBytes * 8;
    const bps = totalBits / durationInSeconds;
    if (bps >= 1000000) {
      return `~${(bps / 1000000).toFixed(2)} Mbps`;
    }
    return `~${(bps / 1000).toFixed(0)} kbps`;
  };

  const resolutionQuality = videoMetadata?.videoHeight
    ? getResolutionQuality(videoMetadata.videoHeight)
    : null;

  const fps = videoMetadata?.fps
    ? videoMetadata.fps.toFixed(2) + ' FPS'
    : 'Unknown';

  const handleCopyMetadata = () => {
    const textToCopy = [
      `File Name: ${videoFile.name}`,
      `File Size: ${formatFileSizeDetailed(videoFile.size)}`,
      `File Type: ${videoFile.type || 'Unknown'}`,
      `Last Modified: ${formatDate(videoFile.lastModified)}`,
      `Resolution: ${videoMetadata?.videoWidth || 0} x ${videoMetadata?.videoHeight || 0}${resolutionQuality ? ` (${resolutionQuality.label})` : ''}`,
      `FPS: ${fps}`,
      `Aspect Ratio: ${getAspectRatio(videoMetadata?.videoWidth, videoMetadata?.videoHeight)}`,
      `Duration: ${formatDurationDetailed(videoMetadata?.duration)}`,
      `Estimated Bitrate: ${getEstimatedBitrate(videoFile.size, videoMetadata?.duration)}`,
      `Audio Stream: ${videoMetadata?.hasAudio ? 'Detected' : 'No audio / Silent'}`,
    ].join('\n');

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div className="sidebar-backdrop" onClick={onClose} />

      {/* Slide-out Sidebar Drawer */}
      <aside className="metadata-sidebar" aria-label="Video Metadata Panel">
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-title-group">
            <Film size={20} className="sidebar-title-icon" />
            <h2 className="sidebar-title">Video Metadata</h2>
          </div>
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="sidebar-body">
          {/* File Card */}
          <section className="metadata-card">
            <div className="card-header">
              <FileText size={16} className="card-header-icon" />
              <h3>File Properties</h3>
            </div>
            <div className="metadata-grid">
              <div className="metadata-item">
                <span className="item-label">File Name</span>
                <span className="item-value font-mono break-all" title={videoFile.name}>
                  {videoFile.name}
                </span>
              </div>

              <div className="metadata-item">
                <span className="item-label">MIME Format</span>
                <span className="item-value font-mono">
                  {videoFile.type || 'video/unknown'}
                </span>
              </div>

              <div className="metadata-item">
                <span className="item-label">File Size</span>
                <span className="item-value">
                  <HardDrive size={14} className="inline-icon" />
                  {formatFileSizeDetailed(videoFile.size)}
                </span>
              </div>

              <div className="metadata-item">
                <span className="item-label">Last Modified</span>
                <span className="item-value">
                  <Calendar size={14} className="inline-icon" />
                  {formatDate(videoFile.lastModified)}
                </span>
              </div>
            </div>
          </section>

          {/* Video Stream Card */}
          <section className="metadata-card">
            <div className="card-header">
              <Video size={16} className="card-header-icon" />
              <h3>Video Specifications</h3>
            </div>
            <div className="metadata-grid">
              <div className="metadata-item">
                <span className="item-label">Resolution</span>
                <div className="item-value-row">
                  <span className="item-value font-mono">
                    {videoMetadata?.videoWidth
                      ? `${videoMetadata.videoWidth} × ${videoMetadata.videoHeight}`
                      : 'Loading dimensions...'}
                  </span>
                  {resolutionQuality && (
                    <span
                      className="quality-badge"
                      style={{
                        backgroundColor: `${resolutionQuality.color}22`,
                        color: resolutionQuality.color,
                        borderColor: `${resolutionQuality.color}55`,
                      }}
                    >
                      {resolutionQuality.label}
                    </span>
                  )}
                </div>
              </div>

              <div className="metadata-item">
                <span className="item-label">Aspect Ratio</span>
                <span className="item-value">
                  <Maximize2 size={14} className="inline-icon" />
                  {getAspectRatio(videoMetadata?.videoWidth, videoMetadata?.videoHeight)}
                </span>
              </div>

              <div className="metadata-item">
                <span className="item-label">FPS</span>
                <span className="item-value">
                  <Frame size={14} className="inline-icon" />
                  {fps}
                </span>
              </div>

              <div className="metadata-item">
                <span className="item-label">Duration</span>
                <span className="item-value">
                  <Clock size={14} className="inline-icon" />
                  {formatDurationDetailed(videoMetadata?.duration)}
                </span>
              </div>

              <div className="metadata-item">
                <span className="item-label">Est. Data Bitrate</span>
                <span className="item-value">
                  <Zap size={14} className="inline-icon" />
                  {getEstimatedBitrate(videoFile.size, videoMetadata?.duration)}
                </span>
              </div>
            </div>
          </section>

          {/* Audio & Media Stream Card */}
          <section className="metadata-card">
            <div className="card-header">
              <Volume2 size={16} className="card-header-icon" />
              <h3>Audio & Tracks</h3>
            </div>
            <div className="metadata-grid">
              <div className="metadata-item">
                <span className="item-label">Audio Stream</span>
                <span className="item-value">
                  {videoMetadata?.hasAudio ? (
                    <span className="status-tag status-active">
                      <Volume2 size={13} /> Audio Track Detected
                    </span>
                  ) : (
                    <span className="status-tag status-inactive">
                      <VolumeX size={13} /> No Audio Track / Silent
                    </span>
                  )}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="sidebar-footer">
          <button className="btn-copy-metadata" onClick={handleCopyMetadata}>
            {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Metadata'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
