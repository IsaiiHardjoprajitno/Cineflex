import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedCard = ({ typeLabel, title, image, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        cursor: 'pointer',
        aspectRatio: '16/9',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
      }}
    >
      {/* Background Image */}
      <img 
        src={image} 
        alt={title} 
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.6s cubic-bezier(0.33, 1, 0.68, 1)',
        }}
        className="featured-bg"
      />

      {/* Modern Gradient Overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
        zIndex: 2
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        padding: '2rem',
        zIndex: 3,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <span style={{ 
            color: 'var(--primary)', 
            fontWeight: 900, 
            fontSize: '0.75rem', 
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)'
          }}>
            {typeLabel}
          </span>
          <h3 style={{ 
            fontSize: 'clamp(1.5rem, 4vw, 2.4rem)', 
            fontWeight: 900, 
            margin: 0,
            lineHeight: 1.1,
            color: 'white',
            textShadow: '0 2px 10px rgba(0,0,0,0.8)'
          }}>
            {title}
          </h3>
        </div>

        {/* Play Button Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <motion.div
            whileHover={{ scale: 1.1 }}
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
            }}
          >
            <Play size={20} fill="black" color="black" style={{ marginLeft: '3px' }} />
          </motion.div>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>
            Watch Now
          </span>
        </div>
      </div>

      <style>{`
        div:hover > .featured-bg {
          transform: scale(1.08);
        }
      `}</style>
    </motion.div>
  );
};

const FeaturedSection = ({ onPlay }) => {
  return (
    <section style={{ padding: '2rem 3rem' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '2rem' 
      }}>
        <FeaturedCard 
          typeLabel="FEATURED TV SHOW"
          title="The Boys"
          image="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1920"
          onClick={() => onPlay && onPlay({ title: 'The Boys', type: 'tvshow' })}
        />
        <FeaturedCard 
          typeLabel="FEATURED MOVIE"
          title="Interstellar"
          image="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1920"
          onClick={() => onPlay && onPlay({ title: 'Interstellar', type: 'movie' })}
        />
      </div>
    </section>
  );
};

export default FeaturedSection;
