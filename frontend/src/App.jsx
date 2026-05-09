import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import ContentCard from './components/ContentCard';
import UploadModal from './components/UploadModal';
import SearchModal from './components/SearchModal';
import SignInModal from './components/SignInModal';
import SignUpModal from './components/SignUpModal';
import DetailView from './components/DetailView';
import ContentService from './services/ContentService';
import { Film, Search, TrendingUp, Tv, Clapperboard, AlertCircle, RefreshCw, Ghost, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import HeroSection from './components/HeroSection';
import TopTenSection from './components/TopTenSection';
import FeaturedSection from './components/FeaturedSection';
import CategorySection from './components/CategorySection';

// ─── Skeleton loader card ───────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="glass-panel" style={{ overflow: 'hidden' }}>
    <div className="skeleton" style={{ width: '100%', aspectRatio: '16/9' }} />
    <div style={{ padding: '1.1rem 1.25rem 1.25rem' }}>
      <div className="skeleton" style={{ height: 18, width: '70%', marginBottom: 10 }} />
      <div className="skeleton" style={{ height: 14, width: '90%', marginBottom: 6 }} />
      <div className="skeleton" style={{ height: 14, width: '60%', marginBottom: 20 }} />
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div className="skeleton" style={{ height: 34, width: 80, borderRadius: 8 }} />
      </div>
    </div>
  </div>
);

// ─── Filter tabs ────────────────────────────────────────────────────────────
const FILTERS = [
  { key: 'all',    label: 'All',       Icon: Clapperboard },
  { key: 'movie',  label: 'Movies',    Icon: Film },
  { key: 'tvshow', label: 'TV Shows',  Icon: Tv },
  { key: 'anime',  label: 'Anime',     Icon: Ghost },
];

function App() {
  const [content, setContent]         = useState([]);
  const [isLoading, setIsLoading]     = useState(true);
  const [fetchError, setFetchError]   = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [playingItem, setPlayingItem] = useState(null);
  const [filter, setFilter]           = useState('all');
  const [search, setSearch]           = useState('');

  const [user, setUser]               = useState(null);

  // Helper to change filter and scroll down
  const handleFilterSelect = (key) => {
    setFilter(key);
    // Smooth scroll to the library section
    const section = document.getElementById('movies-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ── Fetch ────────────────────────────────────────────────────────────────
  const fetchContent = async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const data = await ContentService.getAllContent();
      setContent(data || []);
    } catch (err) {
      console.error(err);
      setFetchError('Could not load content. Check your Supabase connection.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { 
    fetchContent(); 
    
    // Auth Listener
    import('./supabaseClient').then(({ supabase }) => {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

      return () => subscription.unsubscribe();
    });
  }, []);

  // ── Derived list (filter + search) ───────────────────────────────────────
  const filtered = useMemo(() => {
    let list = content;
    if (filter !== 'all') {
      // For 'anime', we check if genre/description includes anime or if type is anime
      if (filter === 'anime') {
        list = list.filter(c => 
          c.type === 'anime' || 
          c.description?.toLowerCase().includes('anime') || 
          c.title?.toLowerCase().includes('anime')
        );
      } else {
        list = list.filter(c => c.type === filter);
      }
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c =>
        c.title?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [content, filter, search]);

  const counts = useMemo(() => ({
    all:    content.length,
    movie:  content.filter(c => c.type === 'movie' || !c.type).length,
    tvshow: content.filter(c => c.type === 'tvshow').length,
    anime:  content.filter(c => c.type === 'anime' || c.description?.toLowerCase().includes('anime')).length,
  }), [content]);

  const featured = content[0];

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '6rem' }}>
      <Navbar 
        user={user}
        currentFilter={filter}
        onFilterChange={handleFilterSelect}
        onSignInClick={() => setIsSignInOpen(true)} 
        onSearchClick={() => setIsGlobalSearchOpen(true)}
        onUploadClick={() => setIsUploadOpen(true)}
      />

      {/* When playingItem is active, we render the DetailView and hide the main homepage content */}
      <AnimatePresence>
        {playingItem && (
          <DetailView 
            key="detail-view"
            item={playingItem} 
            onClose={() => setPlayingItem(null)} 
          />
        )}
      </AnimatePresence>

      {!playingItem && (
        <>
          {/* New Hero Section */}
          <HeroSection item={featured} onPlay={setPlayingItem} />

          {/* Top 10 Carousel */}
          <TopTenSection items={content} onPlay={setPlayingItem} />

          {/* Featured Large Cards */}
          <FeaturedSection onPlay={setPlayingItem} />

          {/* Categories / Platform Picks */}
          <CategorySection 
            title="Netflix Originals" 
            subtitle="Platform-focused picks" 
            items={content.filter(c => c.type === 'tvshow').length > 0 ? content.filter(c => c.type === 'tvshow') : content} 
            onPlay={setPlayingItem} 
          />

          <main className="container" style={{ paddingTop: '2rem' }}>

            {/* ── Library Header ─────────────────────────────────────────────── */}
            <section id="movies-section">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem',
              }}>
                {/* Filter tabs */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {FILTERS.map(({ key, label, Icon }) => (
                    <button
                      key={key}
                      className={`filter-tab${filter === key ? ' active' : ''}`}
                      onClick={() => setFilter(key)}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Icon size={14} />
                        {label}
                        <span style={{
                          background: filter === key ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)',
                          borderRadius: '99px',
                          padding: '1px 7px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                        }}>
                          {counts[key]}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div style={{ position: 'relative', width: '280px' }}>
                  <Search
                    size={16}
                    style={{
                      position: 'absolute', left: 12, top: '50%',
                      transform: 'translateY(-50%)', color: 'var(--text-muted)',
                      pointerEvents: 'none',
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Search library…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ paddingLeft: '38px', height: '40px', padding: '0 12px 0 38px' }}
                  />
                </div>
              </div>

              {/* ── States ──────────────────────────────────────────────────── */}

              {/* Loading skeletons */}
              {isLoading && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '1.5rem',
                }}>
                  {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                </div>
              )}

              {/* Error */}
              {!isLoading && fetchError && (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
                  <AlertCircle size={44} color="#ef4444" style={{ marginBottom: '1rem', opacity: 0.7 }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>Failed to load</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{fetchError}</p>
                  <button onClick={fetchContent} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.4rem' }}>
                    <RefreshCw size={15} /> Retry
                  </button>
                </div>
              )}

              {/* Empty */}
              {!isLoading && !fetchError && filtered.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel"
                  style={{ padding: '5rem', textAlign: 'center' }}
                >
                  <Film size={52} color="var(--text-dim)" style={{ marginBottom: '1.25rem' }} />
                  <h3 style={{ marginBottom: '0.5rem', fontSize: '1.3rem' }}>
                    {search ? 'No results found' : 'Library is empty'}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                    {search
                      ? `No content matches "${search}". Try a different search.`
                      : 'Upload the first movie or TV show to get started!'}
                  </p>
                  {!search && (
                    <button 
                      onClick={() => {
                        if (!user) setIsSignInOpen(true);
                        else if (user.user_metadata?.role === 'admin') setIsUploadOpen(true);
                      }}
                      style={{ 
                        padding: '0.75rem 1.5rem', 
                        display: (user && user.user_metadata?.role !== 'admin') ? 'none' : 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.6rem' 
                      }}
                    >
                      <Upload size={18} /> Get Started
                    </button>
                  )}
                </motion.div>
              )}

              {/* Grid */}
              {!isLoading && !fetchError && filtered.length > 0 && (
                <motion.div
                  layout
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem',
                  }}
                >
                  <AnimatePresence mode="popLayout">
                    {filtered.map((item, i) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.04, duration: 0.3 }}
                        layout
                      >
                        <ContentCard item={item} onPlay={setPlayingItem} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </section>
          </main>
        </>
      )}

      {/* ── Modals ─────────────────────────────────────────────────────── */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={fetchContent}
      />
      <SearchModal 
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
      />
      <SignInModal 
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
        onSwitchToSignUp={() => {
          setIsSignInOpen(false);
          setIsSignUpOpen(true);
        }}
      />
      <SignUpModal 
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        onSwitchToSignIn={() => {
          setIsSignUpOpen(false);
          setIsSignInOpen(true);
        }}
      />
    </div>
  );
}

export default App;
