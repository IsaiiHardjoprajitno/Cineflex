import React from 'react';
import { Play, Tv, Film, Star, Trash2 } from 'lucide-react';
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

const ContentCard = ({ item, onPlay, isAdmin, onDelete }) => {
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
        aspectRatio: '2/3',
        background: item.poster_url || item.backdrop_url 
          ? `url(${item.poster_url || item.backdrop_url}) center/cover no-repeat` 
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

        {/* Hover overlay with play button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            position: 'absolute', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 4,
            transition: 'opacity 0.3s'
          }}
        >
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
            }}
          >
            <Play size={22} fill="white" color="white" style={{ marginLeft: 3 }} />
          </motion.div>
        </motion.div>

        {/* Admin Actions */}
        {isAdmin && (
          <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 10 }}>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              style={{
                background: 'rgba(239, 68, 68, 0.2)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#ef4444',
                padding: '6px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.4)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
              title="Delete Content"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}

        {/* Type badge */}
        <div style={{
          position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 3,
        }}>
          <span style={{
            background: isTvShow ? 'var(--primary)' : 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(6px)',
            padding: '3px 9px',
            borderRadius: '99px',
            fontSize: '0.62rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            border: `1px solid ${isTvShow ? 'rgba(229,9,20,0.4)' : 'rgba(255,255,255,0.1)'}`,
          }}>
            {isTvShow ? <Tv size={9} /> : <Film size={9} />}
            {isTvShow ? 'TV' : 'Movie'}
          </span>
        </div>

        {/* Rating badge */}
        <div style={{
          position: 'absolute', bottom: '0.75rem', left: '0.75rem', zIndex: 3,
        }}>
          {item.rating && (
            <span style={{
              background: 'rgba(0,0,0,0.65)',
              backdropFilter: 'blur(4px)',
              padding: '2px 7px',
              borderRadius: '4px',
              fontSize: '0.65rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: '#FFB800'
            }}>
              <Star size={10} fill="#FFB800" color="#FFB800" /> {(item.rating).toFixed(1)}
            </span>
          )}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '0.9rem 1rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {item.title}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: 600 }}>
            {item.release_date ? item.release_date.split('-')[0] : (dateStr ? dateStr.split(',')[1]?.trim() : '')}
          </span>
          <span style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '1px 5px',
            borderRadius: '4px',
            fontSize: '0.6rem',
            fontWeight: 800,
            color: 'var(--text-muted)'
          }}>HD</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentCard;
