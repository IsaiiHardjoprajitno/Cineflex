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
import SplashIntro from './components/SplashIntro';
import { supabase } from './supabaseClient';
import { Helmet } from 'react-helmet-async';

// ─── Skeleton loader card ───────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="glass-panel" style={{ overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
    <div className="skeleton" style={{ width: '100%', aspectRatio: '2/3' }} />
    <div style={{ padding: '1rem' }}>
      <div className="skeleton" style={{ height: 16, width: '80%', marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 12, width: '40%' }} />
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
  const [profile, setProfile]         = useState(null);
  const [watchlist, setWatchlist]     = useState([]);
  const [watchHistory, setWatchHistory] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12); // Initial items to show
  const [showIntro, setShowIntro]       = useState(true);

  const fetchWatchlist = async (sessionUser) => {
    if (!sessionUser) {
      setWatchlist([]);
      return;
    }
    const userId = sessionUser.id;
    try {
      const [wl, wh, profile] = await Promise.all([
        ContentService.getWatchlist(userId),
        ContentService.getWatchHistory(userId),
        ContentService.getProfile(userId)
      ]);
      setWatchlist(wl);
      setWatchHistory(wh);
      setProfile(profile);
      
      if (!profile) {
        // Initialize profile
        const newProfile = {
          id: userId,
          username: sessionUser?.email?.split('@')[0] || 'User',
          full_name: sessionUser?.user_metadata?.full_name || '',
          avatar_url: sessionUser?.user_metadata?.avatar_url || ''
        };
        await ContentService.updateProfile(newProfile);
        setProfile(newProfile);
      }
    } catch (err) {
      console.error('Failed to load user data:', err);
    }
  };

  // Helper to change filter and scroll down
  const handleFilterSelect = (key) => {
    setFilter(key);
    // Smooth scroll to the library section
    const section = document.getElementById('movies-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isAdmin = user?.user_metadata?.role === 'admin';

  const handleDelete = async (item) => {
    if (!window.confirm(`Are you sure you want to delete "${item.title}"?`)) return;
    
    try {
      // If storage_path is missing (old uploads), we try to extract it from file_url
      let storagePath = item.storage_path;
      if (!storagePath && item.file_url) {
        const parts = item.file_url.split('/movies/');
        if (parts.length > 1) {
          storagePath = parts[1];
        }
      }

      await ContentService.deleteContent(item.id, storagePath);
      fetchContent();
    } catch (err) {
      console.error(err);
      alert('Delete failed');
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

  const handleToggleWatchlist = async (item) => {
    if (!user) {
      setIsSignInOpen(true);
      return;
    }
    try {
      await ContentService.toggleWatchlist(user.id, item.id);
      fetchWatchlist(user.id);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { 
    fetchContent(); 
    
    // Auth Listener
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) fetchWatchlist(currentUser.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) fetchWatchlist(currentUser.id);
      else setWatchlist([]);
    });

    return () => subscription.unsubscribe();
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
      } else if (filter === 'movie') {
        list = list.filter(c => c.type === 'movie' || !c.type);
      } else if (filter === 'tvshow') {
        list = list.filter(c => c.type === 'tvshow');
      } else {
        // Dynamic genre keyword filtering
        list = list.filter(c => 
          c.type === filter || 
          c.description?.toLowerCase().includes(filter) ||
          c.title?.toLowerCase().includes(filter)
        );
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
    <>
      <AnimatePresence mode="wait">
        {showIntro && (
          <SplashIntro key="splash" onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <Helmet>
        <title>Cineflex — Stream Movies & TV Shows</title>
        <meta name="description" content="Watch your favorite movies and series in stunning HD quality on Cineflex. No ads, just pure cinema." />
      </Helmet>

      <div style={{ minHeight: '100vh', paddingBottom: '6rem', opacity: showIntro ? 0 : 1, transition: 'opacity 0.5s ease-in' }}>
        <Navbar 
          user={user}
          profile={profile}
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
              isLiked={watchlist.some(w => w.id === playingItem?.id)}
              onToggleWatchlist={() => handleToggleWatchlist(playingItem)}
              user={user}
              relatedContent={content.filter(c => c.id !== playingItem?.id && (c.type === playingItem?.type)).slice(0, 8)}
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

            {/* Continue Watching Row */}
            {user && watchHistory.length > 0 && (
              <CategorySection 
                title="Continue Watching" 
                subtitle="Pick up where you left off" 
                items={watchHistory} 
                onPlay={setPlayingItem} 
              />
            )}

            {/* My Watchlist Row */}
            {user && watchlist.length > 0 && (
              <CategorySection 
                title="My Watchlist" 
                subtitle="Continue where you left off" 
                items={watchlist} 
                onPlay={setPlayingItem} 
              />
            )}

            {/* Trending Row */}
            <CategorySection 
              title="Trending Now" 
              subtitle="The most popular titles this week" 
              items={[...content].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 10)} 
              onPlay={setPlayingItem} 
            />

            {/* Categories / Platform Picks */}
            <CategorySection 
              title="Cineflex Originals" 
              subtitle="Exclusive platform picks" 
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
                      {search ? 'No results found' : (isAdmin ? 'Library is empty' : 'Check back later')}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                      {search
                        ? `No content matches "${search}". Try a different search.`
                        : (isAdmin ? 'Upload the first movie or TV show to get started!' : 'New content will appear here soon.')}
                    </p>
                    {!search && isAdmin && (
                      <button 
                        onClick={() => setIsUploadOpen(true)}
                        style={{ 
                          padding: '0.75rem 1.5rem', 
                          display: 'inline-flex', 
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
                      gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                      gap: '1.5rem',
                    }}
                  >
                    <AnimatePresence mode="popLayout">
                      {filtered.slice(0, visibleCount).map((item, i) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: (i % 12) * 0.04, duration: 0.3 }}
                          layout
                        >
                          <ContentCard 
                            item={item} 
                            onPlay={setPlayingItem} 
                            isAdmin={isAdmin}
                            onDelete={() => handleDelete(item)}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}

                {filtered.length > visibleCount && (
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
                    <button 
                      onClick={() => setVisibleCount(prev => prev + 12)}
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '0.8rem 2rem',
                        borderRadius: '12px'
                      }}
                    >
                      Show More
                    </button>
                  </div>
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
    </>
  );
}

export default App;
