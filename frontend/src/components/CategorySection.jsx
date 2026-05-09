import React, { useState } from 'react';
import ContentCard from './ContentCard';

const PLATFORMS = ['Netflix', 'Max', 'Disney+', 'Prime Video', 'Apple TV+'];

const CategorySection = ({ title, subtitle, items = [], onPlay }) => {
  const [activePlatform, setActivePlatform] = useState('Netflix');

  return (
    <section style={{ padding: '4rem 3rem' }}>
      
      {/* Header & Tabs */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-end',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '2rem'
      }}>
        
        {/* Title */}
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' }}>{title}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{subtitle}</p>
        </div>

        {/* Platform Tabs */}
        <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          {PLATFORMS.map(platform => (
            <button
              key={platform}
              onClick={() => setActivePlatform(platform)}
              style={{
                background: 'transparent',
                border: 'none',
                color: activePlatform === platform ? 'white' : 'var(--text-muted)',
                fontWeight: 600,
                fontSize: '1rem',
                padding: '0.5rem 0',
                position: 'relative',
                cursor: 'pointer',
                borderRadius: 0
              }}
            >
              {platform}
              {activePlatform === platform && (
                <div style={{
                  position: 'absolute',
                  bottom: -1, left: 0, right: 0,
                  height: '3px',
                  background: 'var(--primary)',
                  borderRadius: '3px 3px 0 0',
                  boxShadow: '0 -2px 10px var(--primary-glow)'
                }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Carousel of Cards */}
      <div 
        className="hide-scrollbar"
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: '1.5rem',
          paddingBottom: '2rem',
          scrollBehavior: 'smooth'
        }}
      >
        {items.length > 0 ? items.map(item => (
          <div key={item.id} style={{ minWidth: '280px', flexShrink: 0 }}>
            <ContentCard item={item} onPlay={onPlay} />
          </div>
        )) : (
          <div style={{ padding: '3rem', color: 'var(--text-muted)' }}>
            No content available for {activePlatform}.
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
