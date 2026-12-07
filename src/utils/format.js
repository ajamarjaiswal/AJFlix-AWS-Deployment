export function year(dateStr) {
  if (!dateStr) return '—'
  return dateStr.slice(0, 4)
}

export function rating(vote) {
  if (!vote) return 'NR'
  return vote.toFixed(1)
}

export function runtime(mins) {
  if (!mins) return ''
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return h ? `${h}h ${m}m` : `${m}m`
}

export function displayTitle(item) {
  return item.title || item.name || 'Untitled'
}

export function genreList(item) {
  if (item.genreNames) return item.genreNames
  if (item.genres) return item.genres.map((g) => g.name)
  return []
}
