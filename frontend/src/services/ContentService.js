import { supabase } from '../supabaseClient';

const ContentService = {

  async getAllContent() {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching content:', error);
      throw error;
    }
    return data || [];
  },

  async uploadContent(metadata, file) {
    const { title, description, type = 'movie', season, episode, poster_url, backdrop_url, release_date, rating, tmdb_id } = metadata;

    // 1. Build a clean, unique filename
    const fileExt    = file.name.split('.').pop().toLowerCase();
    const safeTitle  = title.replace(/[^a-z0-9]/gi, '_').slice(0, 40);
    const timestamp  = Date.now();
    const filePath   = `${type}/${safeTitle}_${timestamp}.${fileExt}`;

    // 2. Upload to Storage
    const { error: uploadError } = await supabase.storage
      .from('movies')
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      throw new Error(uploadError.message || 'File upload failed');
    }

    // 3. Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('movies')
      .getPublicUrl(filePath);

    // 4. Insert metadata into DB
    const record = {
      title:       title.trim(),
      description: description?.trim() || null,
      file_url:    publicUrl,
      storage_path: filePath, // Added for easier deletion
      type,
      poster_url:  poster_url || null,
      backdrop_url: backdrop_url || null,
      release_date: release_date || null,
      rating:      rating || null,
      tmdb_id:     tmdb_id || null
    };

    if (type === 'tvshow') {
      record.season  = parseInt(season, 10)  || null;
      record.episode = parseInt(episode, 10) || null;
    }

    const { data, error: dbError } = await supabase
      .from('movies')
      .insert([record])
      .select();

    if (dbError) {
      console.error('DB insert error:', dbError);
      throw new Error(dbError.message || 'Failed to save metadata');
    }

    return data?.[0] ?? null;
  },

  async deleteContent(id, storagePath) {
    // 1. Delete from Storage
    if (storagePath) {
      const { error: storageError } = await supabase.storage
        .from('movies')
        .remove([storagePath]);
      
      if (storageError) {
        console.error('Error deleting from storage:', storageError);
      }
    }

    // 2. Delete from DB
    const { error: dbError } = await supabase
      .from('movies')
      .delete()
      .eq('id', id);

    if (dbError) {
      console.error('Error deleting from DB:', dbError);
      throw dbError;
    }
    
    return true;
  },

  async toggleWatchlist(userId, contentId) {
    if (!userId) throw new Error('Auth required');

    const { data: existing } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId)
      .eq('content_id', contentId)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase
        .from('watchlist')
        .delete()
        .eq('id', existing.id);
      if (error) throw error;
      return false;
    } else {
      const { error } = await supabase
        .from('watchlist')
        .insert([{ user_id: userId, content_id: contentId }]);
      if (error) throw error;
      return true;
    }
  },

  async getWatchlist(userId) {
    if (!userId) return [];
    
    const { data, error } = await supabase
      .from('watchlist')
      .select('content_id, movies(*)')
      .eq('user_id', userId);
    
    if (error) {
      console.error('Watchlist fetch error:', error);
      return [];
    }
    
    // Flatten the joined results
    return data.map(item => item.movies).filter(Boolean);
  },

  async saveProgress(userId, contentId, seconds) {
    if (!userId) return;
    const { error } = await supabase
      .from('watch_history')
      .upsert({ 
        user_id: userId, 
        content_id: contentId, 
        last_position: Math.floor(seconds),
        updated_at: new Date().toISOString()
      }, { 
        onConflict: 'user_id, content_id' 
      });
    
    if (error) console.error('Error saving progress:', error);
  },

  async getWatchHistory(userId) {
    if (!userId) return [];
    
    const { data, error } = await supabase
      .from('watch_history')
      .select('last_position, movies(*)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(10);
    
    if (error) {
      console.error('Watch history fetch error:', error);
      return [];
    }
    
    return data.map(item => ({
      ...item.movies,
      last_position: item.last_position
    })).filter(item => item.id);
  },

  // ─── Profiles ───
  async getProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  async updateProfile(profile) {
    const { error } = await supabase
      .from('profiles')
      .upsert(profile);
    if (error) throw error;
  },

  // ─── Reviews ───
  async getReviews(contentId) {
    const { data, error } = await supabase
      .from('reviews')
      .select('*, profiles(username, avatar_url)')
      .eq('content_id', contentId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async createReview(review) {
    const { data, error } = await supabase
      .from('reviews')
      .upsert(review)
      .select();
    if (error) throw error;
    return data?.[0];
  },

};

export default ContentService;
