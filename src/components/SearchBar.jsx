import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, onSubmit, placeholder = 'Search movies, shows, actors...' }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(value)
      }}
      className="flex items-center gap-3 bg-void-raised border border-void-line rounded-lg px-4 py-3 w-full max-w-2xl focus-within:border-white/40 transition-colors"
    >
      <Search size={20} className="text-white/50 shrink-0" />
      <input
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-transparent outline-none text-white placeholder-white/40 w-full text-base"
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Clear search" className="text-white/50 hover:text-white">
          <X size={18} />
        </button>
      )}
      <button
        type="submit"
        className="hidden sm:inline-flex bg-ember hover:bg-ember-bright transition-colors text-white text-sm font-semibold px-4 py-1.5 rounded-md shrink-0"
      >
        Search
      </button>
    </form>
  )
}
