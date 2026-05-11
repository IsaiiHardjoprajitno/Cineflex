import { ArrowLeft, Play, Plus, Check, Download, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoPlayer from './VideoPlayer';
import ContentService from '../services/ContentService';
import ContentCard from './ContentCard';
import ReviewSection from './ReviewSection';
import { Helmet } from 'react-helmet-async';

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

const DetailView = ({ item, onClose, isLiked, onToggleWatchlist, user, relatedContent = [] }) => {
  const [showPlayer, setShowPlayer] = React.useState(false);

  // Scroll to top when mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [item]);

  if (!item) return null;

  // Use item data or fallbacks
  const bgImage = item.backdrop_url || item.poster_url || item.file_url || 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1920';
  const title = item.title || 'Unknown Title';
  const description = item.description || "No description available.";

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        minHeight: '100vh',
        background: 'var(--bg-main)',
        zIndex: 50, // Below navbar (200) but above library
        paddingBottom: '6rem'
      }}
    >
      <Helmet>
        <title>{title} — Cineflex</title>
        <meta name="description" content={description.slice(0, 160)} />
        <meta property="og:title" content={`${title} — Watch on Cineflex`} />
        <meta property="og:description" content={description.slice(0, 160)} />
        <meta property="og:image" content={bgImage} />
      </Helmet>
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
            {item.rating && (
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '0.4rem', 
                background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 700
              }}>
                <span style={{ color: '#FFB800' }}>★</span> {item.rating.toFixed(1)} <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>/ 10</span>
              </div>
            )}
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.4rem', 
              background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', color: 'white'
            }}>
              <span style={{ opacity: 0.5 }}>📅</span> {item.release_date || 'Unknown'}
            </div>
            {item.type && (
              <div style={{ 
                background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'capitalize'
              }}>
                {item.type}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setShowPlayer(true)}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.9rem 2.5rem', fontSize: '1.1rem', borderRadius: '12px'
              }}
            >
              <Play size={20} fill="currentColor" /> Play
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleWatchlist(); }}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: isLiked ? 'rgba(74, 222, 128, 0.1)' : 'rgba(255,255,255,0.1)', 
                border: isLiked ? '1px solid rgba(74, 222, 128, 0.2)' : '1px solid rgba(255,255,255,0.1)',
                padding: '0.9rem 1.5rem', fontSize: '1rem', borderRadius: '12px',
                color: isLiked ? '#4ade80' : 'white'
              }}
            >
              {isLiked ? <Check size={20} /> : <Plus size={20} color="var(--primary)" />} 
              {isLiked ? 'In Watchlist' : 'Add to Watchlist'}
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

      {/* ─── Reviews & Ratings ─── */}
      <div style={{ padding: '0 3rem' }}>
        <ReviewSection contentId={item.id} user={user} />
      </div>

      {/* ─── Related Content ─── */}
      {relatedContent.length > 0 && (
        <section style={{ padding: '4rem 3rem' }}>
          <h3 className="section-header-accent" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>More Like This</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {relatedContent.slice(0, 4).map(rc => (
              <ContentCard key={rc.id} item={rc} onPlay={() => window.scrollTo({top: 0, behavior: 'smooth'})} />
            ))}
          </div>
        </section>
      )}

      {/* ─── Video Player Overlay ─── */}
      <AnimatePresence>
        {showPlayer && (
          <VideoPlayer
            src={item.file_url}
            title={item.title}
            initialTime={item.last_position || 0}
            onClose={() => setShowPlayer(false)}
            onProgress={(time) => {
              if (user) ContentService.saveProgress(user.id, item.id, time);
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DetailView;
