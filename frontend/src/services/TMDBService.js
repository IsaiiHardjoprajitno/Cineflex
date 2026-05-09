const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const TMDBService = {
  async searchContent(query, type = 'movie') {
    if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_TMDB_API_KEY') {
      console.warn('TMDB API Key missing. Please set VITE_TMDB_API_KEY in .env');
      return null;
    }

    const endpoint = type === 'movie' ? '/search/movie' : '/search/tv';
    const url = `${TMDB_BASE_URL}${endpoint}?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const result = data.results[0]; // Take the first match
        return {
          title: result.title || result.name,
          description: result.overview,
          posterPath: result.poster_path ? `https://image.tmdb.org/t/p/w500${result.poster_path}` : null,
          backdropPath: result.backdrop_path ? `https://image.tmdb.org/t/p/original${result.backdrop_path}` : null,
          releaseDate: result.release_date || result.first_air_date,
          rating: result.vote_average,
          tmdbId: result.id
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching TMDB metadata:', error);
      return null;
    }
  }
};

export default TMDBService;
