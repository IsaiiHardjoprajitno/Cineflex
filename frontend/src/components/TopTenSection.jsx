import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const DUMMY_TOP_10 = [
  { id: 1, title: 'Remarkably Bright Creatures', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=600' },
  { id: 2, title: 'Mortal Kombat II', image: 'https://media.rawg.io/media/games/aa3/aa36ba4b486a03ddfaef274fb4f5afd4.jpg' },
  { id: 3, title: 'No Place to be Single', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600' },
  { id: 4, title: 'Swapped', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600' },
  { id: 5, title: 'Ready or Not 2', image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&q=80&w=600' },
  { id: 6, title: 'Super Mario Movie', image: 'https://images.unsplash.com/photo-1612404730960-5c71577fca11?auto=format&fit=crop&q=80&w=600' },
  { id: 7, title: 'The Drama', image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=600' },
  { id: 8, title: 'Beast', image: 'https://images.unsplash.com/photo-1535016120720-40c746a6580c?auto=format&fit=crop&q=80&w=600' },
  { id: 9, title: 'Hop', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600' },
  { id: 10, title: 'Mystery Item', image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&q=80&w=600' }
];

const TopTenSection = ({ items = [] }) => {
  const containerRef = useRef(null);
  
  // Use DB items if we have at least 5, otherwise use fallback dummy data for MVP screenshot match
  const displayItems = items.length >= 5 ? items.slice(0, 10) : DUMMY_TOP_10;

  return (
    <section style={{ padding: '3rem 0 1rem', overflow: 'hidden' }}>
      
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.75rem', 
        padding: '0 3rem',
        marginBottom: '1.5rem'
      }}>
        <h2 className="text-hollow-red" style={{ fontSize: '3.2rem', margin: 0, lineHeight: 1 }}>
          TOP 10
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', fontWeight: 800, fontSize: '0.7rem', letterSpacing: '0.2em', opacity: 0.8 }}>
          <span>CONTENT</span>
          <span>TODAY</span>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div 
        ref={containerRef}
        className="hide-scrollbar"
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: '1rem',
          padding: '0 3rem 1.5rem 3.5rem',
          scrollBehavior: 'smooth',
          position: 'relative'
        }}
      >
        {displayItems.map((item, index) => {
          const number = index + 1;
          const imageUrl = item.poster_url || item.image || item.file_url || DUMMY_TOP_10[index]?.image || DUMMY_TOP_10[0].image;

          return (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              style={{
                position: 'relative',
                minWidth: '160px',
                height: '240px',
                flexShrink: 0,
                cursor: 'pointer'
              }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Massive hollow number overlapping the left edge */}
              <div 
                className="text-hollow-number"
                style={{
                  position: 'absolute',
                  left: number === 10 ? '-42px' : '-22px', 
                  bottom: '-5px',
                  fontSize: '7rem',
                  zIndex: 10,
                  pointerEvents: 'none',
                  opacity: 0.9
                }}
              >
                {number}
              </div>

              {/* Poster Card */}
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '8px',
                overflow: 'hidden',
                background: 'var(--bg-card)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                position: 'relative',
                zIndex: 5,
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <img 
                  src={imageUrl} 
                  alt={item.title} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: '35%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                  zIndex: 2
                }} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default TopTenSection;
