import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedCard = ({ typeLabel, title, image, isTv }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      style={{
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: 'pointer',
        aspectRatio: '16/9',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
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
          transition: 'transform 0.5s ease',
        }}
        className="featured-bg"
      />

      {/* Gradient Overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 40%, transparent 100%)',
        zIndex: 2
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        padding: '2rem',
        zIndex: 3,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
      }}>
        <div>
          <div style={{ 
            color: 'var(--primary)', 
            fontWeight: 800, 
            fontSize: '0.8rem', 
            letterSpacing: '0.1em',
            marginBottom: '0.5rem',
            textTransform: 'uppercase'
          }}>
            {typeLabel}
          </div>
          <h3 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 800, 
            margin: 0,
            lineHeight: 1.1
          }}>
            {title}
          </h3>
        </div>

        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--primary)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px var(--primary-glow)',
            padding: 0
          }}
        >
          <Play size={28} fill="white" color="white" style={{ marginLeft: '4px' }} />
        </motion.button>
      </div>

      <style>{`
        div:hover > .featured-bg {
          transform: scale(1.05);
        }
      `}</style>
    </motion.div>
  );
};

const FeaturedSection = () => {
  return (
    <section style={{ padding: '2rem 3rem' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', 
        gap: '2rem' 
      }}>
        <FeaturedCard 
          typeLabel="FEATURED TV SHOW"
          title="The Boys"
          image="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1920"
          isTv={true}
        />
        <FeaturedCard 
          typeLabel="FEATURED MOVIE"
          title="Remarkably Bright Creatures"
          image="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1920"
          isTv={false}
        />
      </div>
    </section>
  );
};

export default FeaturedSection;
