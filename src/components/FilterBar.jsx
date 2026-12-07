import { SlidersHorizontal } from 'lucide-react'

export default function FilterBar({ genres, genre, setGenre, sort, setSort, minRating, setMinRating, showLanguage }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-8 bg-void-soft border border-void-line rounded-lg p-3">
      <SlidersHorizontal size={16} className="text-white/40 shrink-0" />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="bg-void-raised text-sm text-white border border-void-line rounded-md px-3 py-1.5 outline-none"
      >
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="bg-void-raised text-sm text-white border border-void-line rounded-md px-3 py-1.5 outline-none"
      >
        <option value="popularity">Sort: Popularity</option>
        <option value="rating">Sort: Rating</option>
        <option value="newest">Sort: Newest</option>
      </select>

      <label className="flex items-center gap-2 text-sm text-white/70">
        Min rating
        <input
          type="range"
          min={0}
          max={9}
          step={1}
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="accent-ember-bright"
        />
        <span className="text-white/90 tabular-nums w-6">{minRating}+</span>
      </label>

      {showLanguage && (
        <select className="bg-void-raised text-sm text-white border border-void-line rounded-md px-3 py-1.5 outline-none">
          <option>Language: Any</option>
          <option>English</option>
          <option>Spanish</option>
          <option>Korean</option>
          <option>French</option>
        </select>
      )}
    </div>
  )
}
