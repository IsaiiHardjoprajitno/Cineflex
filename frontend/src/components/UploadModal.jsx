import React, { useState } from 'react';
import { X, Upload, CheckCircle, AlertCircle, Loader2, Film, Tv } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ContentService from '../services/ContentService';
import TMDBService from '../services/TMDBService';
import { SearchIcon, Sparkles } from 'lucide-react';

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const [contentType, setContentType] = useState('movie');
  const [formData, setFormData] = useState({ title: '', description: '', season: '', episode: '' });
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });
  const [errorMessage, setErrorMessage] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const reset = () => {
    setStatus('idle');
    setFormData({ title: '', description: '', season: '', episode: '' });
    setFiles([]);
    setUploadProgress({ current: 0, total: 0 });
    setContentType('movie');
    setErrorMessage('');
  };

  const handleClose = () => { reset(); onClose(); };

  const parseFileName = (name) => {
    // Try to find S01E01 or 1x01 patterns
    const sMatch = name.match(/S(\d+)\s*E(\d+)/i);
    const xMatch = name.match(/(\d+)x(\d+)/i);
    const epMatch = name.match(/Episode\s*(\d+)/i);
    
    if (sMatch) return { season: sMatch[1], episode: sMatch[2] };
    if (xMatch) return { season: xMatch[1], episode: xMatch[2] };
    if (epMatch) return { season: '', episode: epMatch[1] };
    return { season: '', episode: '' };
  };

  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList).map(file => {
      const { season, episode } = parseFileName(file.name);
      return {
        file,
        id: Math.random().toString(36).substr(2, 9),
        title: file.name.replace(/\.[^/.]+$/, "").replace(/[._-]/g, " "),
        season: season || formData.season,
        episode: episode || formData.episode
      };
    });
    setFiles(prev => [...prev, ...newFiles]);
  };

  const fetchMetadata = async (id) => {
    const item = files.find(f => f.id === id);
    if (!item) return;

    const data = await TMDBService.searchContent(item.title, contentType);
    if (data) {
      setFiles(prev => prev.map(f => f.id === id ? {
        ...f,
        title: data.title,
        description: data.description,
        posterUrl: data.posterPath,
        backdropUrl: data.backdropPath,
        releaseDate: data.releaseDate,
        rating: data.rating,
        tmdbId: data.tmdbId,
        metadataFetched: true
      } : f));
    }
  };

  const fetchAllMetadata = async () => {
    for (const file of files) {
      if (!file.metadataFetched) {
        await fetchMetadata(file.id);
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) return;
    setStatus('loading');
    setUploadProgress({ current: 0, total: files.length });
    
    try {
      for (let i = 0; i < files.length; i++) {
        const item = files[i];
        setUploadProgress(prev => ({ ...prev, current: i + 1 }));
        
        await ContentService.uploadContent({
          title: item.title,
          description: item.description || formData.description,
          type: contentType,
          season: item.season,
          episode: item.episode,
          poster_url: item.posterUrl,
          backdrop_url: item.backdropUrl,
          release_date: item.releaseDate,
          rating: item.rating,
          tmdb_id: item.tmdbId
        }, item.file);
      }
      setStatus('success');
      setTimeout(() => {
        onUploadSuccess();
        handleClose();
      }, 1800);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Upload failed. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.88)',
          backdropFilter: 'blur(10px)',
          zIndex: 400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          onClick={e => e.stopPropagation()}
          className="glass-panel"
          style={{
            width: '100%',
            maxWidth: '520px',
            padding: '2.25rem',
            position: 'relative',
            background: 'rgba(12,12,12,0.97)',
            maxHeight: '92vh',
            overflowY: 'auto',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
            <div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>Upload Content</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0.2rem 0 0' }}>
                Add a movie or TV show episode to the library
              </p>
            </div>
            <button
              onClick={handleClose}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--glass-border)',
                borderRadius: '50%',
                width: 36,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                flexShrink: 0,
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* ── Success State ── */}
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center', padding: '2.5rem 1rem' }}
            >
              <div style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: 'rgba(74, 222, 128, 0.1)',
                border: '2px solid rgba(74,222,128,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
              }}>
                <CheckCircle size={36} color="#4ade80" />
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Upload Successful!</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {uploadProgress.total} {uploadProgress.total === 1 ? 'file' : 'files'} added to the library
              </p>
            </motion.div>
          ) : status === 'loading' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ textAlign: 'center', padding: '3rem 1rem' }}
            >
              <div style={{ position: 'relative', width: 80, height: 80, margin: '0 auto 1.5rem' }}>
                <Loader2 size={80} className="spin" color="var(--primary)" style={{ opacity: 0.2 }} />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                  fontWeight: 800
                }}>
                  {Math.round((uploadProgress.current / uploadProgress.total) * 100)}%
                </div>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Uploading Content...</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Processing file {uploadProgress.current} of {uploadProgress.total}
              </p>
              <div style={{
                width: '100%',
                height: 4,
                background: 'rgba(255,255,255,0.05)',
                borderRadius: 2,
                marginTop: '1.5rem',
                overflow: 'hidden'
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}
                  style={{ height: '100%', background: 'var(--primary)' }}
                />
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* ── Type Selector ── */}
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[
                  { value: 'movie', label: 'Movie', Icon: Film },
                  { value: 'tvshow', label: 'TV Show', Icon: Tv },
                ].map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setContentType(value)}
                    style={{
                      flex: 1,
                      padding: '0.9rem',
                      borderRadius: '12px',
                      border: `1px solid ${contentType === value ? 'var(--primary)' : 'var(--glass-border)'}`,
                      background: contentType === value ? 'rgba(229,9,20,0.12)' : 'rgba(255,255,255,0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.4rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      transform: 'none',
                      boxShadow: contentType === value ? '0 0 0 1px var(--primary)' : 'none',
                    }}
                  >
                    <Icon size={20} color={contentType === value ? 'var(--primary)' : 'var(--text-muted)'} />
                    <span style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: contentType === value ? 'white' : 'var(--text-muted)',
                    }}>{label}</span>
                  </button>
                ))}
              </div>

              {/* ── Title ── */}
              <div style={{ marginBottom: '1rem' }}>
                <label>{contentType === 'movie' ? 'Movie' : 'Series'} Title *</label>
                <input
                  type="text"
                  placeholder={contentType === 'movie' ? 'e.g. Inception' : 'e.g. Breaking Bad'}
                  required
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              {/* ── Season / Episode (TV only) ── */}
              <AnimatePresence>
                {contentType === 'tvshow' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginBottom: '1rem' }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <div style={{ flex: 1 }}>
                        <label>Season *</label>
                        <input
                          type="number"
                          min="1"
                          placeholder="1"
                          required={contentType === 'tvshow'}
                          value={formData.season}
                          onChange={e => setFormData({ ...formData, season: e.target.value })}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label>Episode *</label>
                        <input
                          type="number"
                          min="1"
                          placeholder="1"
                          required={contentType === 'tvshow'}
                          value={formData.episode}
                          onChange={e => setFormData({ ...formData, episode: e.target.value })}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Description ── */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label>Description</label>
                <textarea
                  rows="3"
                  placeholder="Brief synopsis or description…"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* ── File Drop Zone ── */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
                  <label style={{ marginBottom: 0 }}>Files *</label>
                  {files.length > 0 && (
                    <button 
                      type="button" 
                      onClick={() => setFiles([])}
                      style={{ fontSize: '0.75rem', color: 'var(--primary)', background: 'none', border: 'none', padding: 0 }}
                    >
                      Clear All
                    </button>
                  )}
                </div>
                
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  style={{
                    border: `2px dashed ${dragOver ? 'var(--primary)' : files.length > 0 ? 'rgba(229,9,20,0.5)' : 'var(--glass-border)'}`,
                    borderRadius: '12px',
                    padding: files.length > 0 ? '1rem' : '2rem 1rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    position: 'relative',
                    background: dragOver
                      ? 'rgba(229,9,20,0.07)'
                      : files.length > 0
                        ? 'rgba(255,255,255,0.01)'
                        : 'rgba(255,255,255,0.02)',
                    transition: 'all 0.2s',
                    maxHeight: files.length > 0 ? '240px' : 'none',
                    overflowY: 'auto'
                  }}
                >
                  <input
                    type="file"
                    accept="video/*"
                    multiple
                    webkitdirectory="true"
                    onChange={e => handleFiles(e.target.files)}
                    style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%', display: files.length > 0 ? 'none' : 'block' }}
                  />
                  
                  {files.length === 0 ? (
                    <>
                      <Upload
                        size={28}
                        color={dragOver ? 'var(--primary)' : 'var(--text-muted)'}
                        style={{ marginBottom: '0.5rem' }}
                      />
                      <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Drop folder or files here or <span style={{ color: 'var(--primary)' }}>browse</span>
                      </p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                        Support for full seasons and bulk uploads
                      </p>
                    </>
                  ) : (
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                        <button
                          type="button"
                          onClick={fetchAllMetadata}
                          style={{
                            background: 'rgba(59, 130, 246, 0.1)',
                            color: '#60a5fa',
                            border: '1px solid rgba(59,130,246,0.2)',
                            padding: '0.4rem 0.75rem',
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem'
                          }}
                        >
                          <Sparkles size={14} /> Auto-fill Metadata
                        </button>
                      </div>

                      {files.map((item, idx) => (
                        <div key={item.id} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '1rem', 
                          padding: '0.75rem', 
                          background: 'rgba(255,255,255,0.03)', 
                          borderRadius: '12px',
                          marginBottom: idx === files.length - 1 ? 0 : '0.75rem',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                          {item.posterUrl ? (
                            <img 
                              src={item.posterUrl} 
                              alt="Poster" 
                              style={{ width: '48px', height: '72px', borderRadius: '6px', objectFit: 'cover' }} 
                            />
                          ) : (
                            <div style={{ 
                              width: '48px', 
                              height: '72px', 
                              borderRadius: '6px', 
                              background: 'rgba(255,255,255,0.05)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}>
                              <Film size={18} color="var(--text-dim)" />
                            </div>
                          )}
                          
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <input 
                                  value={item.title} 
                                  onChange={e => {
                                    const newFiles = [...files];
                                    newFiles[idx].title = e.target.value;
                                    setFiles(newFiles);
                                  }}
                                  style={{ 
                                    background: 'none', 
                                    border: 'none', 
                                    padding: 0, 
                                    fontSize: '0.9rem', 
                                    fontWeight: 700, 
                                    color: 'white',
                                    width: '100%',
                                    outline: 'none'
                                  }}
                                />
                                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                    S{item.season || '?' } E{item.episode || '?'}
                                  </span>
                                  <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                                    {(item.file.size / 1024 / 1024).toFixed(1)} MB
                                  </span>
                                </div>
                              </div>
                              <div style={{ display: 'flex', gap: '0.25rem' }}>
                                <button 
                                  type="button"
                                  onClick={() => fetchMetadata(item.id)}
                                  title="Search Metadata"
                                  style={{ background: 'none', border: 'none', color: 'var(--text-dim)', padding: '4px' }}
                                >
                                  <SearchIcon size={14} />
                                </button>
                                <button 
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFiles(files.filter(f => f.id !== item.id));
                                  }}
                                  style={{ background: 'none', border: 'none', color: 'var(--text-dim)', padding: '4px' }}
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            </div>
                            
                            {item.description && (
                              <p style={{ 
                                fontSize: '0.7rem', 
                                color: 'var(--text-muted)', 
                                margin: '0.5rem 0 0',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                              }}>
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                      
                      <div 
                        onClick={() => document.getElementById('add-more-input').click()}
                        style={{ 
                          marginTop: '0.75rem', 
                          padding: '0.5rem', 
                          border: '1px dashed rgba(255,255,255,0.1)', 
                          borderRadius: '8px', 
                          textAlign: 'center', 
                          fontSize: '0.8rem', 
                          color: 'var(--text-muted)',
                          cursor: 'pointer'
                        }}
                      >
                        + Add more files
                        <input
                          id="add-more-input"
                          type="file"
                          accept="video/*"
                          multiple
                          onChange={e => handleFiles(e.target.files)}
                          style={{ display: 'none' }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ── Error ── */}
              <AnimatePresence>
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{
                      color: '#ef4444',
                      background: 'rgba(239,68,68,0.08)',
                      border: '1px solid rgba(239,68,68,0.2)',
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      marginBottom: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.88rem',
                    }}
                  >
                    <AlertCircle size={16} style={{ flexShrink: 0 }} />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Submit ── */}
              <button
                type="submit"
                disabled={status === 'loading' || files.length === 0}
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  fontSize: '1rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  letterSpacing: '0.01em',
                }}
              >
                <Upload size={16} /> 
                {files.length > 1 
                  ? `Publish ${files.length} Items` 
                  : `Publish ${contentType === 'movie' ? 'Movie' : 'Episode'}`
                }
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UploadModal;
