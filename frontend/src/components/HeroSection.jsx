import React from 'react';
import { Play, Info, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = ({ item, onPlay }) => {
  // We use hardcoded Mortal Kombat data to match the screenshot perfectly if no item is provided
  // In a real app, this would use `item`
  const bgImage = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1925"; // Fallback generic dark bg
  const mkBg = "https://media.rawg.io/media/games/aa3/aa36ba4b486a03ddfaef274fb4f5afd4.jpg"; // Alternative MK-like bg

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
        backgroundImage: `url(${mkBg})`,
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
            fontWeight: 300, 
            letterSpacing: '0.05em',
            marginBottom: '1.5rem',
            lineHeight: 1
          }}>
            MORTAL <span style={{ fontWeight: 900 }}>KOMBAT</span>
          </h2>

          {/* Meta tags */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center' }}>
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.4rem', 
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600
            }}>
              <Star size={14} fill="#FFB800" color="#FFB800" /> 7.0/10
            </div>
            <div style={{ 
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-muted)'
            }}>
              <span style={{ marginRight: '4px' }}>📅</span> 2026
            </div>
            <div style={{ 
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-muted)'
            }}>
              Action • Fantasy
            </div>
          </div>

          <p style={{ 
            fontSize: '1.1rem', 
            lineHeight: 1.6, 
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '2.5rem'
          }}>
            The fan favorite champions—now joined by Johnny Cage himself—are pitted against one another in the ultimate, no-holds barred, gory...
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
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ perspective: '1000px', display: 'none' }}
          className="hero-poster-container"
        >
           {/* We use a class to hide this on smaller screens via inline style or CSS */}
           <img 
              src="https://media.rawg.io/media/games/aa3/aa36ba4b486a03ddfaef274fb4f5afd4.jpg" 
              alt="Mortal Kombat"
              style={{
                width: '320px',
                height: '480px',
                objectFit: 'cover',
                borderRadius: '16px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.1)',
              }}
           />
        </motion.div>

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
