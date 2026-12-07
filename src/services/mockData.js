// Original, non-copyrighted placeholder catalog for demo/offline use.
// Posters/backdrops are generated from picsum.photos seeds so every title
// gets a stable, unique image without bundling real artwork.

function poster(seed) {
  return `https://picsum.photos/seed/${seed}/500/750`
}
function backdrop(seed) {
  return `https://picsum.photos/seed/${seed}-wide/1600/900`
}

let uid = 1000
function title(name, { genres, year, rating, seed, overview, runtime }) {
  uid += 1
  return {
    id: uid,
    title: name,
    name,
    media_type: 'movie',
    poster_path: poster(seed || name.replace(/\s+/g, '-').toLowerCase()),
    backdrop_path: backdrop(seed || name.replace(/\s+/g, '-').toLowerCase()),
    vote_average: rating,
    release_date: `${year}-01-01`,
    first_air_date: `${year}-01-01`,
    overview,
    genreNames: genres,
    runtime,
  }
}

export const MOCK_CATALOG = {
  trending: [
    title('Crimson Horizon', { genres: ['Action', 'Thriller'], year: 2025, rating: 8.4, overview: 'A disgraced pilot is pulled back into the sky when the one route she knows becomes the only way to stop a war.', runtime: 128 }),
    title('The Glass Orchard', { genres: ['Drama'], year: 2024, rating: 7.9, overview: 'Three estranged siblings return to their family vineyard and uncover a secret that changes everything they believed about their mother.', runtime: 111 }),
    title('Nightfall Protocol', { genres: ['Sci-Fi', 'Thriller'], year: 2025, rating: 8.1, overview: 'When a city-wide blackout hides a bigger conspiracy, an off-grid hacker becomes the last line of defense.', runtime: 132 }),
    title('Paper Lanterns', { genres: ['Romance', 'Drama'], year: 2023, rating: 7.6, overview: 'Two rival food-truck owners find themselves falling for each other during a citywide festival.', runtime: 102 }),
    title('Iron Tide', { genres: ['Action'], year: 2024, rating: 7.8, overview: 'A retired diver is dragged back into the underworld of deep-sea salvage when an old partner resurfaces.', runtime: 119 }),
    title('The Hollow Choir', { genres: ['Horror'], year: 2025, rating: 7.3, overview: 'A small-town choir director discovers the new hymn book is rewriting more than just the music.', runtime: 97 }),
  ],
  popularMovies: [
    title('Velvet Static', { genres: ['Drama', 'Music'], year: 2024, rating: 7.7, overview: 'A one-hit band reunites for a final tour that forces them to reckon with why they fell apart.', runtime: 114 }),
    title('Concrete Kings', { genres: ['Action', 'Drama'], year: 2023, rating: 7.5, overview: 'Two brothers on opposite sides of the law collide during the biggest heist of their lives.', runtime: 124 }),
    title('The Last Cartographer', { genres: ['Adventure'], year: 2022, rating: 7.9, overview: 'A mapmaker races a rival expedition to chart the last unmapped valley on Earth.', runtime: 121 }),
    title('Salt & Static', { genres: ['Thriller'], year: 2025, rating: 8.0, overview: 'A storm-chasing meteorologist uncovers evidence that the "natural" disasters are anything but.', runtime: 108 }),
    title('Marigold Ave', { genres: ['Comedy', 'Drama'], year: 2023, rating: 7.4, overview: 'A chaotic block party becomes the backdrop for a neighborhood learning to trust each other again.', runtime: 99 }),
    title('The Understudy', { genres: ['Drama'], year: 2024, rating: 7.6, overview: 'A backup performer gets one night to prove she was never really the backup.', runtime: 105 }),
  ],
  topRated: [
    title('Ashes of Meridian', { genres: ['Drama', 'War'], year: 2021, rating: 8.8, overview: 'A field medic\'s letters home become the emotional record of a forgotten campaign.', runtime: 141 }),
    title('The Quiet Algorithm', { genres: ['Sci-Fi', 'Drama'], year: 2022, rating: 8.6, overview: 'An engineer discovers the AI she built to prevent loneliness has started making choices of its own.', runtime: 118 }),
    title('Copper Season', { genres: ['Drama'], year: 2020, rating: 8.5, overview: 'A family farm\'s last harvest becomes a reckoning with three generations of buried resentment.', runtime: 127 }),
    title('Harborlight', { genres: ['Drama', 'Romance'], year: 2019, rating: 8.3, overview: 'A lighthouse keeper and a marine biologist build an unlikely friendship across one long winter.', runtime: 109 }),
    title('The Cartwright Inquiry', { genres: ['Mystery', 'Thriller'], year: 2023, rating: 8.4, overview: 'A small-town journalist reopens a decades-old disappearance and finds the whole town has a version of the truth.', runtime: 122 }),
    title('Migration', { genres: ['Documentary-style Drama'], year: 2021, rating: 8.7, overview: 'Three families on three continents chase the same season in search of a better one.', runtime: 116 }),
  ],
  nowPlaying: [
    title('Skybound', { genres: ['Action', 'Adventure'], year: 2026, rating: 7.8, overview: 'A stranded cargo pilot has forty-eight hours to cross a collapsing airspace.', runtime: 112 }),
    title('The Ledger', { genres: ['Crime', 'Drama'], year: 2026, rating: 7.9, overview: 'A forensic accountant follows a single misplaced decimal into the middle of a cartel.', runtime: 120 }),
    title('Fable House', { genres: ['Fantasy'], year: 2026, rating: 7.6, overview: 'A children\'s book illustrator discovers her drawings are leaking into the real world.', runtime: 104 }),
    title('Restless Static', { genres: ['Horror', 'Mystery'], year: 2026, rating: 7.5, overview: 'A late-night radio host starts receiving calls from listeners who don\'t exist yet.', runtime: 96 }),
    title('The Long Convoy', { genres: ['Action', 'Drama'], year: 2026, rating: 7.7, overview: 'A supply convoy crew must hold the line when the route they\'re protecting becomes the target.', runtime: 129 }),
    title('Sundown Motel', { genres: ['Thriller'], year: 2026, rating: 7.4, overview: 'A desk clerk\'s quiet night shift turns into a standoff with a guest who isn\'t who they claim.', runtime: 101 }),
  ],
  upcoming: [
    title('The Orbit Room', { genres: ['Sci-Fi'], year: 2027, rating: 0, overview: 'A space station\'s last crew must decide who gets the only seat home.', runtime: 0 }),
    title('Lowlands', { genres: ['Drama'], year: 2027, rating: 0, overview: 'A flood-displaced family rebuilds their life one borrowed room at a time.', runtime: 0 }),
    title('Static Bloom', { genres: ['Romance', 'Sci-Fi'], year: 2027, rating: 0, overview: 'Two strangers keep meeting in the same simulated memory, unsure which of them is real.', runtime: 0 }),
    title('The Foundry', { genres: ['Action'], year: 2027, rating: 0, overview: 'A shuttered steel town becomes the site of an underground fight league with real stakes.', runtime: 0 }),
    title('Nightgarden', { genres: ['Horror'], year: 2027, rating: 0, overview: 'A botanist inherits a greenhouse that only blooms after dark — and only for her.', runtime: 0 }),
    title('Departures', { genres: ['Drama'], year: 2027, rating: 0, overview: 'An air-traffic controller\'s final shift becomes an unexpected reunion with everyone she\'s guided home.', runtime: 0 }),
  ],
  popularTV: [
    title('Borderlines', { genres: ['Drama'], year: 2024, rating: 8.2, overview: 'Four customs officers on a remote crossing navigate the gray areas of the law and of each other.', runtime: 45 }),
    title('The Signal House', { genres: ['Mystery', 'Sci-Fi'], year: 2023, rating: 8.0, overview: 'A decommissioned listening station picks up a broadcast that shouldn\'t exist.', runtime: 48 }),
    title('Kitchen Republic', { genres: ['Comedy'], year: 2025, rating: 7.7, overview: 'A chaotic restaurant collective tries to run a kitchen democratically. It does not go well.', runtime: 30 }),
    title('Firstborn', { genres: ['Drama', 'Family'], year: 2022, rating: 7.9, overview: 'A multigenerational household navigates ambition, tradition, and who really runs things.', runtime: 50 }),
    title('The Understory', { genres: ['Crime', 'Drama'], year: 2024, rating: 8.1, overview: 'A park ranger turned detective investigates crimes on the edge of a vast national forest.', runtime: 47 }),
    title('Nightshift General', { genres: ['Drama'], year: 2023, rating: 7.8, overview: 'The overnight staff of a city hospital hold the building together while the world sleeps.', runtime: 44 }),
  ],
  Action: [
    title('Redline City', { genres: ['Action'], year: 2024, rating: 7.6, overview: 'An ex-racer is pulled into one last job through the city\'s most dangerous underground circuit.', runtime: 108 }),
    title('Blacksite', { genres: ['Action', 'Thriller'], year: 2023, rating: 7.5, overview: 'A disavowed operative has one night to clear her name before her own agency erases her.', runtime: 115 }),
    title('Steelfall', { genres: ['Action'], year: 2025, rating: 7.7, overview: 'A demolition expert must stop the very building he wired from taking down half the city.', runtime: 110 }),
    title('Vantage Point Zero', { genres: ['Action', 'Thriller'], year: 2022, rating: 7.4, overview: 'A close-protection officer becomes the last obstacle in a plot years in the making.', runtime: 118 }),
    title('The Breach', { genres: ['Action'], year: 2026, rating: 7.6, overview: 'A coastal defense unit scrambles when a routine drill turns into the real thing.', runtime: 122 }),
    title('Overdrive', { genres: ['Action'], year: 2024, rating: 7.3, overview: 'A convoy of getaway drivers must outrun a crew that always knows their next move.', runtime: 104 }),
  ],
  Comedy: [
    title('Reply All', { genres: ['Comedy'], year: 2024, rating: 7.2, overview: 'An office assistant accidentally replies-all to the whole company and has to own it for a week.', runtime: 96 }),
    title('The Wedding Vendors', { genres: ['Comedy'], year: 2023, rating: 7.4, overview: 'A florist, a DJ, and a caterer form an uneasy alliance to survive wedding season.', runtime: 101 }),
    title('Family Style', { genres: ['Comedy'], year: 2025, rating: 7.1, overview: 'A big, loud family reunion goes sideways when three exes show up to the same lake house.', runtime: 98 }),
    title('Second Draft', { genres: ['Comedy', 'Romance'], year: 2022, rating: 7.5, overview: 'A ghostwriter falls for the memoirist whose terrible first draft she\'s been hired to fix.', runtime: 100 }),
    title('The Pitch Meeting', { genres: ['Comedy'], year: 2024, rating: 7.0, overview: 'A junior employee accidentally pitches the worst idea in company history — and it gets approved.', runtime: 93 }),
    title('Neighborhood Watch', { genres: ['Comedy'], year: 2023, rating: 7.3, overview: 'A suburban block\'s amateur watch group stumbles into a mystery way above their pay grade.', runtime: 97 }),
  ],
  Horror: [
    title('The Tenant Below', { genres: ['Horror'], year: 2025, rating: 7.4, overview: 'A new apartment comes with a downstairs neighbor no one has ever seen leave.', runtime: 95 }),
    title('Harvest Moon Motel', { genres: ['Horror'], year: 2023, rating: 7.2, overview: 'A rideshare driver\'s wrong turn strands her at a roadside motel that keeps its guests.', runtime: 92 }),
    title('The Quiet Ones', { genres: ['Horror', 'Mystery'], year: 2024, rating: 7.6, overview: 'A hearing-impaired teenager is the only one who notices something is very wrong with the new neighbors.', runtime: 99 }),
    title('Rootbound', { genres: ['Horror'], year: 2026, rating: 7.3, overview: 'A community garden project uncovers something the soil was never meant to give back.', runtime: 94 }),
    title('Static Hour', { genres: ['Horror', 'Thriller'], year: 2022, rating: 7.5, overview: 'Every night at 3:17, the same message repeats on every screen in the house.', runtime: 90 }),
    title('The Understairs', { genres: ['Horror'], year: 2025, rating: 7.1, overview: 'A family renovating their inherited home finds a door that was bricked up for a reason.', runtime: 88 }),
  ],
  'Sci-Fi': [
    title('Deep Ledger', { genres: ['Sci-Fi'], year: 2025, rating: 7.8, overview: 'A salvage crew finds a derelict ship carrying a memory no one was supposed to survive.', runtime: 124 }),
    title('The Synth Choir', { genres: ['Sci-Fi', 'Drama'], year: 2024, rating: 7.9, overview: 'A composer\'s AI collaborator starts writing music about a future that hasn\'t happened yet.', runtime: 113 }),
    title('Terraform', { genres: ['Sci-Fi'], year: 2023, rating: 7.7, overview: 'The first colonists on a terraformed world discover the planet\'s ecosystem is adapting to them, too.', runtime: 130 }),
    title('Halflight', { genres: ['Sci-Fi', 'Thriller'], year: 2026, rating: 7.6, overview: 'A courier who runs data between rival arcologies gets handed a package that starts changing her.', runtime: 107 }),
    title('The Recursion', { genres: ['Sci-Fi'], year: 2022, rating: 7.8, overview: 'A physicist keeps waking up on the same day, but the people around her remember the last loop.', runtime: 116 }),
    title('Driftwood Station', { genres: ['Sci-Fi', 'Drama'], year: 2024, rating: 7.5, overview: 'A remote research outpost loses contact with Earth — and one researcher insists that\'s the good news.', runtime: 111 }),
  ],
}

export const MOCK_CAST = [
  { id: 1, name: 'Dara Okonkwo', character: 'Lead Role', profile_path: null },
  { id: 2, name: 'Mateo Reyes', character: 'Supporting Role', profile_path: null },
  { id: 3, name: 'Freya Lindqvist', character: 'Supporting Role', profile_path: null },
  { id: 4, name: 'Priya Nair', character: 'Supporting Role', profile_path: null },
  { id: 5, name: 'Tobias Kim', character: 'Supporting Role', profile_path: null },
  { id: 6, name: 'Elena Voss', character: 'Supporting Role', profile_path: null },
]

export function mockSearch(query) {
  const q = query.trim().toLowerCase()
  const all = Object.values(MOCK_CATALOG).flat()
  const seen = new Set()
  return all.filter((m) => {
    if (seen.has(m.id)) return false
    const match = m.title.toLowerCase().includes(q) || (m.genreNames || []).some((g) => g.toLowerCase().includes(q))
    if (match) seen.add(m.id)
    return match
  })
}
