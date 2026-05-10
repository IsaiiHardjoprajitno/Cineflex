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

};

export default ContentService;
