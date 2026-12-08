
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Play, Plus, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { backdropUrl } from '../services/tmdb.js'
import { displayTitle, genreList, rating, year } from '../utils/format.js'
import { useMyList } from '../context/MyListContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function MovieModal({ movie, onClose }) {
  const navigate = useNavigate()

  const { isInList, toggleMyList } = useMyList()
  const { showToast } = useToast()

  const [listLoading, setListLoading] = useState(false)

  async function handleMyList() {
    if (listLoading) return

    setListLoading(true)

    try {
      const result = await toggleMyList(movie)

      showToast(
        result.action === 'removed'
          ? 'Removed from My List'
          : 'Added to My List',
        'success'
      )
    } catch (error) {
      showToast(
        error.message || 'Unable to update My List',
        'error'
      )
    } finally {
      setListLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-void-soft rounded-xl overflow-hidden max-w-lg w-full border border-void-line shadow-2xl"
          >
            <div className="relative h-56">
              <img
                src={backdropUrl(movie.backdrop_path)}
                alt=""
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-void-soft to-transparent" />

              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5">
              <h3 className="font-display text-3xl text-white tracking-wide mb-2">
                {displayTitle(movie)}
              </h3>

              <div className="flex items-center gap-3 text-xs text-white/70 mb-3">
                <span className="text-emerald-400 font-semibold">
                  {rating(movie.vote_average)}
                </span>

                <span>{year(movie.release_date)}</span>

                <span>{genreList(movie).slice(0, 2).join(' · ')}</span>
              </div>

              <p className="text-white/80 text-sm leading-relaxed line-clamp-4 mb-5">
                {movie.overview}
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate(`/watch/${movie.id}`)}
                  className="flex items-center gap-2 bg-white text-black font-semibold px-4 py-2 rounded-md hover:bg-white/85"
                >
                  <Play size={16} fill="currentColor" />
                  Play
                </button>

                <button
                  onClick={handleMyList}
                  disabled={listLoading}
                  className="flex items-center gap-2 bg-white/10 text-white font-medium px-4 py-2 rounded-md border border-white/20 hover:bg-white/20 disabled:opacity-50"
                >
                  {isInList(movie.id)
                    ? <Check size={16} />
                    : <Plus size={16} />}

                  {listLoading ? 'Please wait...' : 'My List'}
                </button>

                <button
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  className="ml-auto text-sm text-white/60 hover:text-white underline underline-offset-4"
                >
                  Full details
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
