const API_KEY = '54a35b84d08fd25f77f4bc43877e230f';
const BASE_URL = 'https://api.themoviedb.org/3';

export const getPopularMovies = async (options) => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`, options);
  const data = await response.json();
  return data.results;
};
export const searchMovies = async (query, options) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`,
    options,
  );
  const data = await response.json();
  return data.results;
};
