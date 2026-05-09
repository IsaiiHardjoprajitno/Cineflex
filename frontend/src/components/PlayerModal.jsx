import React, { useRef, useEffect } from 'react';
import { X, Download, Film, Tv, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PlayerModal = ({ item, onClose }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden';
    }
    return () => { document.body.style.overflow = ''; };
  }, [item]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!item) return null;

  const isTvShow = item.type === 'tvshow';
  const dateStr = item.created_at
    ? new Date(item.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : '';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.92)',
          backdropFilter: 'blur(12px)',
          zIndex: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          onClick={e => e.stopPropagation()}
          className="glass-panel"
          style={{
            width: '100%',
            maxWidth: '960px',
            overflow: 'hidden',
            position: 'relative',
            background: 'rgba(12,12,12,0.97)',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              zIndex: 10,
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid var(--glass-border)',
              borderRadius: '50%',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              color: 'white',
              backdropFilter: 'blur(6px)',
            }}
          >
            <X size={18} />
          </button>

          {/* Video Player */}
          <div style={{
            width: '100%',
            aspectRatio: '16/9',
            background: '#000',
            position: 'relative',
          }}>
            {item.file_url ? (
              <video
                ref={videoRef}
                src={item.file_url}
                controls
                autoPlay
                style={{ width: '100%', height: '100%', display: 'block', background: '#000' }}
              >
                Your browser does not support video playback.
              </video>
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                gap: '1rem',
              }}>
                {isTvShow ? <Tv size={56} opacity={0.3} /> : <Film size={56} opacity={0.3} />}
                <p style={{ fontSize: '0.9rem' }}>No video source available</p>
              </div>
            )}
          </div>

          {/* Meta */}
          <div style={{ padding: '1.5rem 2rem 2rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                {/* Badges row */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                  <span style={{
                    background: isTvShow ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                    border: `1px solid ${isTvShow ? 'rgba(229,9,20,0.4)' : 'rgba(255,255,255,0.15)'}`,
                    padding: '3px 10px',
                    borderRadius: '99px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}>
                    {isTvShow ? <Tv size={10} /> : <Film size={10} />}
                    {isTvShow ? 'TV Show' : 'Movie'}
                  </span>
                  <span style={{
                    background: 'rgba(255,215,0,0.1)',
                    border: '1px solid rgba(255,215,0,0.25)',
                    padding: '3px 10px',
                    borderRadius: '99px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: '#ffd700',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}>
                    HD
                  </span>
                </div>

                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 0.25rem', lineHeight: 1.2 }}>
                  {item.title}
                </h2>

                {isTvShow && item.season && item.episode && (
                  <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', margin: '0 0 0.75rem' }}>
                    Season {item.season} &bull; Episode {item.episode}
                  </p>
                )}

                {dateStr && (
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4, marginBottom: '0.75rem' }}>
                    <Calendar size={12} /> Added {dateStr}
                  </p>
                )}

                {item.description && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '640px' }}>
                    {item.description}
                  </p>
                )}
              </div>

              {item.file_url && (
                <a
                  href={item.file_url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem 1.1rem',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    transition: 'background 0.2s',
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                >
                  <Download size={15} /> Download
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PlayerModal;
