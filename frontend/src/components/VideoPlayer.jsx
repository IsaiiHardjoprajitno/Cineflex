import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Settings, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VideoPlayer = ({ src, title, initialTime = 0, onProgress, onClose }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeout = useRef(null);

  useEffect(() => {
    if (videoRef.current && initialTime > 0) {
      videoRef.current.currentTime = initialTime;
    }
  }, [initialTime]);

  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current.currentTime);
    if (onProgress) onProgress(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(videoRef.current.duration);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current.parentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  return (
    <div 
      className="video-container"
      style={{
        position: 'fixed', inset: 0, background: '#000', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
      onMouseMove={handleMouseMove}
    >
      <video
        ref={videoRef}
        src={src}
        style={{ width: '100%', maxHeight: '100vh' }}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
        autoPlay
      />

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%, rgba(0,0,0,0.4) 100%)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              padding: '2rem'
            }}
          >
            {/* Top Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>{title}</h3>
              <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white' }}>
                <X size={28} />
              </button>
            </div>

            {/* Middle (Large Play Button) */}
            {!isPlaying && (
              <motion.button
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                onClick={togglePlay}
                style={{
                  alignSelf: 'center', background: 'rgba(229,9,20,0.8)',
                  width: '80px', height: '80px', borderRadius: '50%', border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}
              >
                <Play size={40} fill="white" />
              </motion.button>
            )}

            {/* Bottom Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Progress Bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.8rem', minWidth: '40px' }}>{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  style={{
                    flex: 1, accentColor: 'var(--primary)', height: '4px',
                    cursor: 'pointer'
                  }}
                />
                <span style={{ fontSize: '0.8rem', minWidth: '40px' }}>{formatTime(duration)}</span>
              </div>

              {/* Control Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <button onClick={togglePlay} style={{ background: 'none', border: 'none', color: 'white' }}>
                    {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
                  </button>
                  <button onClick={() => videoRef.current.currentTime -= 10} style={{ background: 'none', border: 'none', color: 'white' }}>
                    <RotateCcw size={24} />
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button onClick={() => setIsMuted(!isMuted)} style={{ background: 'none', border: 'none', color: 'white' }}>
                      {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.1}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => setVolume(parseFloat(e.target.value))}
                      style={{ width: '80px', accentColor: 'white', height: '3px' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <button style={{ background: 'none', border: 'none', color: 'white' }}>
                    <Settings size={24} />
                  </button>
                  <button onClick={toggleFullscreen} style={{ background: 'none', border: 'none', color: 'white' }}>
                    <Maximize size={24} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .video-container input[type="range"] {
          -webkit-appearance: none;
          background: rgba(255,255,255,0.2);
          border-radius: 99px;
        }
        .video-container input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          background: white;
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
};

export default VideoPlayer;
