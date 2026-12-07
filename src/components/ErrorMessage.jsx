import { AlertTriangle, RotateCcw } from 'lucide-react'

export default function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4 border border-void-line rounded-lg bg-void-soft">
      <AlertTriangle className="text-ember-bright mb-3" size={28} />
      <p className="text-white/80 text-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 text-sm font-medium bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-md text-white"
        >
          <RotateCcw size={14} /> Try again
        </button>
      )}
    </div>
  )
}
