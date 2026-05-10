import React from 'react';
import { Play, Tv, Film, Star } from 'lucide-react';
import { motion } from 'framer-motion';

// Gradient palettes for cards without thumbnails
const GRADIENTS = [
  'linear-gradient(135deg, #1a0a0a 0%, #3d0e0e 100%)',
  'linear-gradient(135deg, #0a0a1a 0%, #0e0e3d 100%)',
  'linear-gradient(135deg, #0a1a0a 0%, #0e3d0e 100%)',
  'linear-gradient(135deg, #1a1a0a 0%, #3d3d0e 100%)',
  'linear-gradient(135deg, #1a0a1a 0%, #3d0e3d 100%)',
  'linear-gradient(135deg, #0a1a1a 0%, #0e3d3d 100%)',
];

const hashTitle = (title = '') => {
  let h = 0;
  for (let i = 0; i < title.length; i++) h = (h * 31 + title.charCodeAt(i)) | 0;
  return Math.abs(h) % GRADIENTS.length;
};

const ContentCard = ({ item, onPlay }) => {
  const isTvShow = item.type === 'tvshow';
  const gradient = GRADIENTS[hashTitle(item.title)];
  const dateStr = item.created_at
    ? new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="glass-panel"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        position: 'relative',
      }}
      onClick={() => onPlay && onPlay(item)}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16/9',
        background: item.backdrop_url || item.poster_url 
          ? `url(${item.backdrop_url || item.poster_url}) center/cover no-repeat` 
          : gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Noise overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.07\'/%3E%3C/svg%3E")',
          opacity: 0.5,
        }} />

        {/* Play button */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'rgba(229,9,20,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 0 12px rgba(229,9,20,0.15)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <Play size={22} fill="white" color="white" style={{ marginLeft: 3 }} />
        </motion.div>

        {/* Type badge */}
        <div style={{
          position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 3,
        }}>
          <span style={{
            background: isTvShow ? 'var(--primary)' : 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(6px)',
            padding: '3px 9px',
            borderRadius: '99px',
            fontSize: '0.68rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            border: `1px solid ${isTvShow ? 'rgba(229,9,20,0.4)' : 'rgba(255,255,255,0.2)'}`,
          }}>
            {isTvShow ? <Tv size={10} /> : <Film size={10} />}
            {isTvShow ? 'TV Show' : 'Movie'}
          </span>
        </div>

        {/* Rating and HD badges */}
        <div style={{
          position: 'absolute', bottom: '0.75rem', right: '0.75rem', zIndex: 3,
          display: 'flex', gap: '0.5rem', alignItems: 'center'
        }}>
          {item.rating && (
            <span style={{
              background: 'rgba(0,0,0,0.65)',
              backdropFilter: 'blur(4px)',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '0.65rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
              color: 'white'
            }}>
              <Star size={10} fill="#FFB800" color="#FFB800" /> {(item.rating).toFixed(1)}
            </span>
          )}
          <span style={{
            background: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(4px)',
            padding: '2px 7px',
            borderRadius: '4px',
            fontSize: '0.65rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#ffd700',
          }}>HD</span>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.1rem 1.25rem 1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ margin: '0 0 0.2rem 0', fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.3 }}>
          {item.title}
        </h3>

        {isTvShow && item.season && item.episode && (
          <div style={{
            color: 'var(--primary)',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '0.5rem',
            letterSpacing: '0.02em',
          }}>
            Season {item.season} &bull; Episode {item.episode}
          </div>
        )}

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
          margin: '0 0 1rem 0',
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1,
        }}>
          {item.description || 'No description available for this content.'}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          {dateStr && (
            <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>{dateStr}</span>
          )}
          <button
            style={{
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginLeft: 'auto',
            }}
            onClick={e => { e.stopPropagation(); onPlay && onPlay(item); }}
          >
            <Play size={13} fill="white" /> Watch
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentCard;
