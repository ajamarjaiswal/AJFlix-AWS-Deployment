import axios from 'axios'
import { MOCK_CATALOG, MOCK_CAST, mockSearch } from './mockData.js'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3'
const IMG_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p'

// If no key is configured, AJFlix runs entirely on local demo data so the
// app is explorable out of the box. Add a real TMDB key in .env to go live.
export const USING_MOCK_DATA = !API_KEY

const client = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
  timeout: 10000,
})

export function posterUrl(path, size = 'w500') {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${IMG_BASE}/${size}${path}`
}

export function backdropUrl(path, size = 'original') {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${IMG_BASE}/${size}${path}`
}

async function request(endpoint, params, mockKey) {
  if (USING_MOCK_DATA) {
    await new Promise((r) => setTimeout(r, 250 + Math.random() * 350))
    return { results: MOCK_CATALOG[mockKey] || [] }
  }
  try {
    const { data } = await client.get(endpoint, { params })
    return data
  } catch (err) {
    console.error(`TMDB request failed for ${endpoint}:`, err)
    throw new Error('Unable to reach the catalog service right now.')
  }
}

export const tmdb = {
  trending: () => request('/trending/movie/week', {}, 'trending'),
  popularMovies: () => request('/movie/popular', {}, 'popularMovies'),
  topRated: () => request('/movie/top_rated', {}, 'topRated'),
  nowPlaying: () => request('/movie/now_playing', {}, 'nowPlaying'),
  upcoming: () => request('/movie/upcoming', {}, 'upcoming'),
  popularTV: () => request('/tv/popular', {}, 'popularTV'),
  byGenre: (genreName) => request('/discover/movie', {}, genreName),

  async details(id, mediaType = 'movie') {
    if (USING_MOCK_DATA) {
      await new Promise((r) => setTimeout(r, 250))
      const all = Object.values(MOCK_CATALOG).flat()
      const found = all.find((m) => String(m.id) === String(id))
      if (!found) throw new Error('Title not found.')
      return {
        ...found,
        genres: (found.genreNames || []).map((name, i) => ({ id: i, name })),
        runtime: found.runtime || 118,
        credits: {
          cast: MOCK_CAST,
          crew: [{ job: 'Director', name: 'Amara Jansen' }],
        },
        similar: { results: MOCK_CATALOG.trending.filter((m) => m.id !== found.id).slice(0, 8) },
      }
    }
    try {
      const { data } = await client.get(`/${mediaType}/${id}`, {
        params: { append_to_response: 'credits,similar,videos' },
      })
      return data
    } catch (err) {
      console.error('TMDB details failed:', err)
      throw new Error('Unable to load this title right now.')
    }
  },

  async search(query) {
    if (!query || !query.trim()) return { results: [] }
    if (USING_MOCK_DATA) {
      await new Promise((r) => setTimeout(r, 300))
      return { results: mockSearch(query) }
    }
    try {
      const { data } = await client.get('/search/multi', { params: { query } })
      return data
    } catch (err) {
      console.error('TMDB search failed:', err)
      throw new Error('Search is unavailable right now.')
    }
  },
}
