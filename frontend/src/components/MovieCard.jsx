import React from 'react';
import { Play, Calendar, Info, Tv, Film } from 'lucide-react';
import { motion } from 'framer-motion';
import ContentService from '../services/ContentService';

const MovieCard = ({ movie }) => {
  const isTvShow = movie.type === 'tvshow';

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-panel" 
      style={{
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'box-shadow 0.3s ease'
      }}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16/9',
        background: '#1a1a1a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Type Badge */}
        <div style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          zIndex: 2,
          display: 'flex',
          gap: '0.5rem'
        }}>
          <span style={{
            background: isTvShow ? 'var(--primary)' : 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(4px)',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            {isTvShow ? <Tv size={12} /> : <Film size={12} />}
            {isTvShow ? 'TV Show' : 'Movie'}
          </span>
        </div>

        {/* Simplified preview: In a real app we'd have thumbnails */}
        <div style={{
          fontSize: '3rem',
          opacity: 0.2
        }}>
          <Play size={64} fill="currentColor" />
        </div>
        
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          right: '1rem',
          zIndex: 2
        }}>
           <span style={{
             background: 'rgba(0,0,0,0.6)',
             padding: '4px 8px',
             borderRadius: '4px',
             fontSize: '0.75rem',
             textTransform: 'uppercase',
             letterSpacing: '1px'
           }}>HD Quality</span>
        </div>
      </div>

      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{movie.title}</h3>
          {isTvShow && (
            <div style={{ 
              color: 'var(--primary)', 
              fontSize: '0.85rem', 
              fontWeight: 700,
              marginTop: '0.25rem'
            }}>
              Season {movie.season} • Episode {movie.episode}
            </div>
          )}
        </div>
        <p style={{ 
          color: 'var(--text-muted)', 
          fontSize: '0.9rem', 
          margin: '0 0 1.5rem 0',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {movie.description || 'No description available for this content.'}
        </p>

        <div style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem' }}>
          <button style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Play size={16} fill="white" /> Watch Now
          </button>
          <button style={{ 
            background: 'rgba(255,255,255,0.1)', 
            border: '1px solid var(--glass-border)',
            padding: '0.5rem',
            width: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Info size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
