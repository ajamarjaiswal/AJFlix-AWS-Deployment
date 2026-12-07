import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import MovieCard from './MovieCard.jsx'
import LoadingSkeleton from './LoadingSkeleton.jsx'
import ErrorMessage from './ErrorMessage.jsx'

export default function MovieRow({ title, items, loading, error, progressMap = {} }) {
  const scrollerRef = useRef(null)
  const [atStart, setAtStart] = useState(true)

  function scrollBy(dir) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  function onScroll() {
    setAtStart(scrollerRef.current.scrollLeft < 20)
  }

  if (error) {
    return (
      <section className="px-4 sm:px-8 mb-10">
        <h2 className="text-lg sm:text-xl font-semibold text-white mb-3">{title}</h2>
        <ErrorMessage message={error} />
      </section>
    )
  }

  if (!loading && (!items || items.length === 0)) return null

  return (
    <section className="mb-10 relative">
      <h2 className="text-lg sm:text-xl font-semibold text-white mb-3 px-4 sm:px-8">{title}</h2>

      <div className="relative group/row">
        {!atStart && (
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="hidden sm:flex absolute left-0 top-0 bottom-0 z-30 w-12 items-center justify-center bg-gradient-to-r from-void to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <ChevronLeft className="text-white" size={28} />
          </button>
        )}
        <button
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          className="hidden sm:flex absolute right-0 top-0 bottom-0 z-30 w-12 items-center justify-center bg-gradient-to-l from-void to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight className="text-white" size={28} />
        </button>

        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 pb-2"
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <LoadingSkeleton key={i} variant="card" />)
            : items.map((movie) => (
                <MovieCard key={movie.id} movie={movie} progressPercent={progressMap[movie.id]} />
              ))}
        </div>
      </div>
    </section>
  )
}
