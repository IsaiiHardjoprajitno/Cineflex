import React from 'react';
import { Play, Info, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = ({ item, onPlay }) => {
  if (!item) {
    return (
      <section style={{
        position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 3rem', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, var(--bg-main) 100%)'
        }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>Welcome to Cineflex</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Upload your first movie or show to see it featured here.</p>
        </div>
      </section>
    );
  }

  const bgImage = item.backdrop_url || item.poster_url || item.file_url;

  return (
    <section style={{
      position: 'relative',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      padding: '0 3rem',
      overflow: 'hidden'
    }}>
      {/* Background Image & Gradient */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        zIndex: 1
      }} />
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.8) 35%, rgba(10,10,10,0.2) 100%)',
        zIndex: 2
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0, height: '30vh',
        background: 'linear-gradient(0deg, var(--bg-main) 0%, transparent 100%)',
        zIndex: 3
      }} />

      {/* Content Wrapper */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '4rem' // Push down below absolute navbar
      }}>
        
        {/* Left Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: '600px' }}
        >
          {/* Logo (Text fallback if no image logo) */}
          <h2 className="font-outfit" style={{ 
            fontSize: '4rem', 
            fontWeight: 800, 
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem',
            lineHeight: 1
          }}>
            {item.title}
          </h2>

          {/* Meta tags */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {item.rating && (
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '0.4rem', 
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600
              }}>
                <Star size={14} fill="#FFB800" color="#FFB800" /> {(item.rating).toFixed(1)}/10
              </div>
            )}
            <div style={{ 
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-muted)'
            }}>
              <span style={{ marginRight: '4px' }}>📅</span> {item.release_date || 'Unknown'}
            </div>
            {item.type && (
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-muted)',
                textTransform: 'capitalize'
              }}>
                {item.type}
              </div>
            )}
          </div>

          <p style={{ 
            fontSize: '1.1rem', 
            lineHeight: 1.6, 
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '2.5rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {item.description || 'No description available for this content.'}
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => onPlay(item)}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.8rem 2.5rem', fontSize: '1.05rem', borderRadius: '8px'
              }}
            >
              <Play size={18} fill="currentColor" /> Play
            </button>
            <button 
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '0.8rem 2rem', fontSize: '1.05rem', borderRadius: '8px'
              }}
            >
              <Info size={18} /> See More
            </button>
          </div>
        </motion.div>

        {/* Right Poster */}
        {item.poster_url && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ perspective: '1000px', display: 'none' }}
            className="hero-poster-container"
          >
             <img 
                src={item.poster_url} 
                alt={item.title}
                style={{
                  width: '320px',
                  height: '480px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.1)',
                }}
             />
          </motion.div>
        )}

      </div>
      <style>{`
        @media (min-width: 1024px) {
          .hero-poster-container {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
