
import { Bookmark, LoaderCircle, AlertCircle } from 'lucide-react'
import { useMyList } from '../context/MyListContext.jsx'
import MovieCard from '../components/MovieCard.jsx'

export default function MyList() {
  const { myList, listLoading, listError } = useMyList()

  return (
    <div className="pt-24 pb-16 px-4 sm:px-8 max-w-[1600px] mx-auto min-h-screen">
      <h1 className="font-display text-4xl tracking-wide text-white mb-2">
        My List
      </h1>

      <p className="text-white/50 mb-8">
        {myList.length} title{myList.length !== 1 ? 's' : ''} saved
      </p>

      {listLoading ? (
        <div className="flex flex-col items-center text-center py-24">
          <LoaderCircle
            size={36}
            className="text-red-500 animate-spin mb-4"
          />
          <p className="text-white/70">Loading your saved movies...</p>
          <p className="text-white/40 text-sm mt-1">
            Connecting to AJFlix database
          </p>
        </div>
      ) : listError ? (
        <div className="flex flex-col items-center text-center py-24 border border-red-500/20 rounded-xl">
          <AlertCircle size={32} className="text-red-400 mb-3" />
          <p className="text-white/80 font-medium">
            Unable to load your list.
          </p>
          <p className="text-red-300/70 text-sm mt-2">
            {listError}
          </p>
        </div>
      ) : myList.length === 0 ? (
        <div className="flex flex-col items-center text-center py-24 border border-dashed border-void-line rounded-xl">
          <Bookmark size={32} className="text-white/30 mb-3" />
          <p className="text-white/70 font-medium">
            Your list is empty.
          </p>
          <p className="text-white/40 text-sm mt-1">
            Tap the + icon on any title to save it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {myList.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}
