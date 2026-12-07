import { useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch.js'
import { tmdb } from '../services/tmdb.js'
import VideoPlayer from '../components/VideoPlayer.jsx'
import { useMyList } from '../context/MyListContext.jsx'
import { displayTitle } from '../utils/format.js'

// Public-domain / royalty-free sample video used as a stand-in for real
// streaming content. Swap with your own licensed CDN source in production.
const SAMPLE_SRC = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

export default function Watch() {
  const { id } = useParams()
  const { data: movie, loading } = useFetch(() => tmdb.details(id, 'movie'), [id])
  const { saveProgress, progress, addToHistory } = useMyList()

  if (loading || !movie) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    )
  }

  const startAt = progress[movie.id]?.percent || 0

  return (
    <VideoPlayer
      src={SAMPLE_SRC}
      title={displayTitle(movie)}
      startAt={startAt}
      onProgress={(pct) => {
        saveProgress(movie, pct)
        if (pct > 5) addToHistory(movie)
      }}
      onNext={() => {}}
    />
  )
}
