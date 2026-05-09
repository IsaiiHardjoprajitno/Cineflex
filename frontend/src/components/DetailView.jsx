import React, { useEffect } from 'react';
import { ArrowLeft, Play, Plus, Download, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

// --- DUMMY DATA FOR MVP ---
const DUMMY_EPISODES = [
  { id: 1, ep: 'E1', duration: '43m', title: '1. Pilot', desc: "Starting over isn't easy, especially for small-town guy John Nolan who, after a life-altering incident, is pursuing his dream...", date: 'Oct 15, 2018', img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800' },
  { id: 2, ep: 'E2', duration: '43m', title: '2. Crash Course', desc: "Talia forces Nolan to confront his personal moral instincts in order to be a good cop after he encounters a kidnapping victim...", date: 'Oct 22, 2018', img: 'https://images.unsplash.com/photo-1533472097365-5b485fb034ee?auto=format&fit=crop&q=80&w=800' },
  { id: 3, ep: 'E3', duration: '43m', title: '3. The Good, the Bad and the Ugly', desc: "After Nolan and Talia lose control of a crime scene, they begin to debate whether people are fundamentally good or bad...", date: 'Oct 29, 2018', img: 'https://images.unsplash.com/photo-1453873531674-2151bcd01707?auto=format&fit=crop&q=80&w=800' },
];

const DUMMY_CAST = [
  { id: 1, name: 'Nathan Fillion', character: 'John Nolan', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: "Melissa O'Neil", character: 'Lucy Chen', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Eric Winter', character: 'Tim Bradford', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Alyssa Diaz', character: 'Angela Lopez', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400' },
  { id: 5, name: 'Mekia Cox', character: 'Nyla Harper', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'Richard T. Jones', character: 'Wade Grey', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
];
// --------------------------

const DetailView = ({ item, onClose }) => {
  // Scroll to top when mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!item) return null;

  // Use item data or fallbacks
  const bgImage = item.file_url || 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1920';
  const title = item.title || 'THE ROOKIE';
  const description = item.description || "Starting over isn't easy, especially for small-town guy John Nolan who, after a life-altering incident, is pursuing his dream of being an LAPD officer. As the force's oldest rookie, he's met with skepticism from some higher-ups who see him as just a walking midlife crisis.";

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        minHeight: '100vh',
        background: 'var(--bg-main)',
        zIndex: 50, // Below navbar (200) but above library
        paddingBottom: '6rem'
      }}
    >
      {/* ─── Hero Background ─── */}
      <div style={{
        position: 'relative',
        height: '85vh',
        width: '100%',
      }}>
        <img 
          src={bgImage} 
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
        />
        {/* Gradient fades to match background */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to right, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.4) 40%, transparent 100%)'
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '30vh',
          background: 'linear-gradient(to top, var(--bg-main) 0%, transparent 100%)'
        }} />

        {/* ─── Top Controls ─── */}
        <div style={{
          position: 'absolute',
          top: '6rem', // Below global navbar
          left: '3rem', right: '3rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <button 
            onClick={onClose}
            style={{ 
              background: 'transparent', border: 'none', padding: 0,
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              color: 'white', fontWeight: 600, fontSize: '1rem'
            }}
          >
            <ArrowLeft size={18} /> Back
          </button>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button style={{ 
              width: '40px', height: '40px', borderRadius: '50%', 
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0
            }}>
              <VolumeX size={18} />
            </button>
            <div style={{
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
              padding: '8px 16px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}>
              <div style={{ width: 6, height: 6, background: 'var(--primary)', borderRadius: '50%' }} />
              Playing trailer
            </div>
          </div>
        </div>

        {/* ─── Hero Content ─── */}
        <div style={{
          position: 'absolute',
          bottom: '15%',
          left: '3rem',
          maxWidth: '600px',
          zIndex: 10
        }}>
          {/* Logo/Title Fallback */}
          <h2 className="font-outfit" style={{ 
            fontSize: '4.5rem', fontWeight: 900, letterSpacing: '-0.02em', 
            lineHeight: 0.9, marginBottom: '1.5rem', fontStyle: 'italic'
          }}>
            {title.toUpperCase()}
          </h2>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.4rem', 
              background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 700
            }}>
              <span style={{ color: '#FFB800' }}>★</span> 8.5 <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>/ 10</span>
            </div>
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.4rem', 
              background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', color: 'white'
            }}>
              <span style={{ opacity: 0.5 }}>📅</span> October 15, 2018
            </div>
            <div style={{ 
              background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600
            }}>
              Crime, Drama, Comedy
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.9rem 2.5rem', fontSize: '1.1rem', borderRadius: '12px'
            }}>
              <Play size={20} fill="currentColor" /> Play
            </button>
            <button style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)',
              padding: '0.9rem 1.5rem', fontSize: '1rem', borderRadius: '12px'
            }}>
              <Plus size={20} color="var(--primary)" /> Add to Watchlist
            </button>
            <button style={{ 
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)',
              width: '52px', height: '52px', borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0
            }}>
              <Download size={20} color="var(--primary)" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Breadcrumb ─── */}
      <div style={{ padding: '0 3rem', display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '3rem' }}>
        <span onClick={onClose} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ArrowLeft size={14} /> Back
        </span>
        <span style={{ color: 'white', fontWeight: 600 }}>{title}</span>
      </div>

      {/* ─── Episodes Section ─── */}
      <section style={{ padding: '0 3rem 4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
          <div>
            <h3 className="section-header-accent" style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0 }}>Episodes</h3>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '1.2rem' }}>Season 1</span>
          </div>
          <button style={{ 
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', 
            padding: '0.5rem 1rem', fontSize: '0.9rem', display: 'flex', gap: '0.5rem', alignItems: 'center'
          }}>
            S1 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>

        <div className="hide-scrollbar" style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
          {DUMMY_EPISODES.map(ep => (
            <div key={ep.id} style={{ minWidth: '380px', flex: '0 0 auto', cursor: 'pointer' }}>
              <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', aspectRatio: '16/9', marginBottom: '1rem' }}>
                <img src={ep.img} alt={ep.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px' }}>
                  <span style={{ background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600 }}>{ep.ep}</span>
                  <span style={{ background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600 }}>{ep.duration}</span>
                </div>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{ep.title}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '0.4rem' }}>
                {ep.desc}
              </p>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{ep.date}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Cast Section ─── */}
      <section style={{ padding: '0 3rem 4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 className="section-header-accent" style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0 }}>Cast</h3>
          <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}>View all</span>
        </div>

        <div className="hide-scrollbar" style={{ display: 'flex', gap: '1.25rem', overflowX: 'auto', paddingBottom: '1rem' }}>
          {DUMMY_CAST.map(actor => (
            <div key={actor.id} style={{ position: 'relative', minWidth: '220px', height: '300px', flex: '0 0 auto', borderRadius: '12px', overflow: 'hidden' }}>
              <img src={actor.img} alt={actor.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 1rem 1rem', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}>
                <h5 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{actor.name}</h5>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{actor.character}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Details Section ─── */}
      <section style={{ padding: '0 3rem' }}>
        <h3 className="section-header-accent" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.5rem' }}>Details</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Overview</h4>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.95rem' }}>
              {description}
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Information</h4>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p>Release Date: October 15, 2018</p>
            </div>
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default DetailView;
