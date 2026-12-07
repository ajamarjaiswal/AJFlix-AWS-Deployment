import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-void">
      <span className="font-display text-3xl text-ember-bright tracking-wide2 mb-4">AJFLIX</span>
      <h1 className="text-6xl font-display text-white mb-2">404</h1>
      <p className="text-white/60 mb-6">Lost your way? This title isn't in our catalog.</p>
      <Link to="/" className="bg-white text-black font-semibold px-6 py-2.5 rounded-md hover:bg-white/85 transition-colors">
        Back to Home
      </Link>
    </div>
  )
}
