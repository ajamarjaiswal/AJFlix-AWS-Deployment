import { Link } from 'react-router-dom'

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Movies', to: '/movies' },
      { label: 'TV Shows', to: '/tv-shows' },
      { label: 'Popular', to: '/popular' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'My List', to: '/my-list' },
      { label: 'Profiles', to: '/profiles' },
      { label: 'Settings', to: '/settings' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About AJFlix', to: '/' },
      { label: 'Careers', to: '/' },
      { label: 'Contact', to: '/' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-void-line mt-16 px-4 sm:px-8 py-12 text-white/50">
      <div className="max-w-[1600px] mx-auto">
        <span className="font-display text-2xl tracking-wide2 text-ember-bright">AJFLIX</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-8">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white/80 text-sm font-semibold mb-3">{col.heading}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-xs mt-10 text-white/30">
          AJFlix is a portfolio demo project. All titles, artwork and streams are original or public-domain
          placeholders — not affiliated with any real streaming service.
        </p>
      </div>
    </footer>
  )
}
