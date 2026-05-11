import React, { useEffect, useState, useRef } from 'react';
import { Home, Grid, ChevronDown, Search, Film, Tv, Ghost, LayoutGrid, Zap, Smile, Clock, Heart, ChevronRight, LogOut, User, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../supabaseClient';

const Navbar = ({ user, profile, currentFilter, onFilterChange, onSignInClick, onSearchClick, onUploadClick }) => {
  const [isBrowseOpen, setIsBrowseOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const dropdownRef = useRef(null);
  const userDropdownRef = useRef(null);

  const handleFilterClick = (key) => {
    if (onFilterChange) onFilterChange(key);
    setIsBrowseOpen(false);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsBrowseOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setIsUserOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Implement the '/' hotkey to trigger global search
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't intercept if they are already typing in an input
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (onSearchClick) onSearchClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearchClick]);

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onFilterChange) onFilterChange('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseClick = (e) => {
    e.preventDefault();
    setIsBrowseOpen(!isBrowseOpen);
  };

  const handleSearchClick = () => {
    if (onSearchClick) onSearchClick();
  };

  return (
    <nav
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: '1.5rem 3rem',
        zIndex: 200,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
      }}
    >
      {/* Logo */}
      <h1 
        onClick={handleHomeClick}
        style={{ 
          fontSize: '1.75rem', 
          fontWeight: 900, 
          margin: 0, 
          letterSpacing: '-0.03em',
          fontFamily: 'Outfit, sans-serif',
          cursor: 'pointer'
        }}
      >
        <span style={{ color: 'var(--primary)' }}>Cine</span>
        <span style={{ color: 'white' }}>flex</span>
      </h1>

      {/* Right Actions */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        
        {/* Links */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <a
            href="#"
            onClick={handleHomeClick}
            style={{
              color: currentFilter === 'all' ? 'white' : 'var(--text-muted)',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'color 0.2s'
            }}
          >
            <Home size={16} /> Home
          </a>

          {/* Browse Dropdown Container */}
          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <a
              href="#"
              onClick={handleBrowseClick}
              style={{
                color: isBrowseOpen ? 'white' : 'var(--text-muted)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'color 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'white'}
              onMouseLeave={e => e.currentTarget.style.color = isBrowseOpen ? 'white' : 'var(--text-muted)'}
            >
              <Grid size={16} /> Browse 
              <motion.div animate={{ rotate: isBrowseOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={14} style={{ marginLeft: '-2px' }} />
              </motion.div>
            </a>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isBrowseOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    top: '150%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '320px',
                    padding: '1.5rem',
                    background: 'rgba(10, 10, 10, 0.85)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                    cursor: 'default'
                  }}
                >
                  {/* BROWSE GRID */}
                  <div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '1rem' }}>
                      BROWSE
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div 
                        className={`dropdown-item${currentFilter === 'movie' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('movie')}
                      >
                        <Film size={16} /> Movies
                      </div>
                      <div 
                        className={`dropdown-item${currentFilter === 'tvshow' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('tvshow')}
                      >
                        <Tv size={16} /> TV Shows
                      </div>
                      <div 
                        className={`dropdown-item${currentFilter === 'anime' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('anime')}
                      >
                        <Ghost size={16} /> Anime
                      </div>
                      <div 
                        className={`dropdown-item${currentFilter === 'action' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('action')}
                      >
                        Action
                      </div>
                      <div 
                        className={`dropdown-item${currentFilter === 'comedy' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('comedy')}
                      >
                        Comedy
                      </div>
                      <div 
                        className={`dropdown-item${currentFilter === 'horror' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('horror')}
                      >
                        Horror
                      </div>
                      <div 
                        className={`dropdown-item${currentFilter === 'romance' ? ' active' : ''}`}
                        onClick={() => handleFilterClick('romance')}
                      >
                        Romance
                      </div>
                    </div>
                  </div>

                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }} />

                  {/* FEATURES */}
                  <div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '1rem' }}>
                      FEATURES
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      
                      {/* Movie Match */}
                      <div className="dropdown-feature">
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '8px', borderRadius: '8px', color: '#3b82f6' }}>
                            <Zap size={18} />
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'white' }}>Movie Match</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>AI-powered picks</div>
                          </div>
                        </div>
                        <ChevronRight size={16} color="var(--text-dim)" />
                      </div>

                      {/* Mood Picker */}
                      <div className="dropdown-feature">
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <div style={{ background: 'rgba(168, 85, 247, 0.1)', padding: '8px', borderRadius: '8px', color: '#a855f7' }}>
                            <Smile size={18} />
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'white' }}>Mood Picker</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Find by feeling</div>
                          </div>
                        </div>
                        <ChevronRight size={16} color="var(--text-dim)" />
                      </div>

                    </div>
                  </div>

                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }} />

                  {/* PERSONAL */}
                  <div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '1rem' }}>
                      PERSONAL
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button className="dropdown-btn"><Clock size={16} /> History</button>
                      <button className="dropdown-btn"><Heart size={16} /> Watchlist</button>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Search */}
        <div 
          onClick={handleSearchClick}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
          title="Press / to search"
        >
          <Search size={18} color="white" />
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            fontWeight: 600
          }}>
            /
          </div>
        </div>

        {/* Auth State */}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }} ref={userDropdownRef}>
            {/* User Profile Trigger */}
            <div 
              onClick={() => setIsUserOpen(!isUserOpen)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.6rem', 
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: '99px',
                background: isUserOpen ? 'rgba(255,255,255,0.08)' : 'transparent',
                transition: 'all 0.2s'
              }}
            >
              {/* Avatar */}
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: 'white',
                fontSize: '0.9rem',
                overflow: 'hidden',
                border: '1.5px solid rgba(255,255,255,0.1)'
              }}>
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  (profile?.username || user?.email || 'U').charAt(0).toUpperCase()
                )}
              </div>
              
              <motion.div animate={{ rotate: isUserOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={14} color="var(--text-muted)" />
              </motion.div>
            </div>

            {/* User Dropdown Menu */}
            <AnimatePresence>
              {isUserOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    top: '130%',
                    right: 0,
                    width: '220px',
                    padding: '0.75rem',
                    background: 'rgba(12, 12, 12, 0.95)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    zIndex: 300
                  }}
                >
                  <div style={{ padding: '0.5rem 0.75rem', marginBottom: '0.5rem' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {profile?.username || user.user_metadata?.full_name || user.email.split('@')[0]}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {user.user_metadata?.role === 'admin' ? 'Administrator' : 'Standard Member'}
                    </div>
                  </div>

                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '0 0.5rem 0.5rem' }} />

                  {/* Admin Only Actions */}
                  {user.user_metadata?.role === 'admin' && (
                    <>
                      <div style={{ padding: '0 0.75rem', fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-dim)', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                        ADMIN PANEL
                      </div>
                      <button 
                        className="dropdown-item" 
                        onClick={() => { onUploadClick(); setIsUserOpen(false); }}
                        style={{ padding: '0.6rem 0.75rem', borderRadius: '6px', width: '100%', textAlign: 'left', background: 'none', border: 'none' }}
                      >
                        <Upload size={14} /> Upload Content
                      </button>
                      <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '0.5rem' }} />
                    </>
                  )}

                  <button 
                    className="dropdown-item" 
                    onClick={() => { /* Profile logic */ setIsUserOpen(false); }}
                    style={{ padding: '0.6rem 0.75rem', borderRadius: '6px', width: '100%', textAlign: 'left', background: 'none', border: 'none' }}
                  >
                    <User size={14} /> My Profile
                  </button>

                  <button 
                    className="dropdown-item logout" 
                    onClick={() => supabase.auth.signOut()}
                    style={{ padding: '0.6rem 0.75rem', borderRadius: '6px', width: '100%', textAlign: 'left', background: 'none', border: 'none', color: '#ef4444' }}
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <button
            onClick={onSignInClick}
            style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1.25rem',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            Sign In
          </button>
        )}
      </div>

      <style>{`
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s;
        }
        .dropdown-item:hover, .dropdown-item.active { color: white; }
        .dropdown-item.active { color: var(--primary); font-weight: 700; }
        
        .dropdown-feature {
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          border-radius: 8px;
          transition: background 0.2s;
          margin: -0.5rem;
          padding: 0.5rem;
        }
        .dropdown-feature:hover { background: rgba(255,255,255,0.05); }

        .dropdown-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          color: white;
          padding: 0.6rem;
          font-size: 0.9rem;
        }
        .dropdown-btn:hover { background: rgba(255,255,255,0.05); }
      `}</style>
    </nav>
  );
};

export default Navbar;
