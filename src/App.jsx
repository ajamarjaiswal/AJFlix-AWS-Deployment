import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Home from './pages/Home.jsx'
import Movies from './pages/Movies.jsx'
import TVShows from './pages/TVShows.jsx'
import Popular from './pages/Popular.jsx'
import Search from './pages/Search.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import Watch from './pages/Watch.jsx'
import MyList from './pages/MyList.jsx'
import Profiles from './pages/Profiles.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'

function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/profiles"
        element={
          <ProtectedRoute requireProfile={false}>
            <Profiles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/watch/:id"
        element={
          <ProtectedRoute>
            <Watch />
          </ProtectedRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell>
              <Home />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/movies"
        element={
          <ProtectedRoute>
            <AppShell>
              <Movies />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tv-shows"
        element={
          <ProtectedRoute>
            <AppShell>
              <TVShows />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/popular"
        element={
          <ProtectedRoute>
            <AppShell>
              <Popular />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <AppShell>
              <Search />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/movie/:id"
        element={
          <ProtectedRoute>
            <AppShell>
              <MovieDetails />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tv/:id"
        element={
          <ProtectedRoute>
            <AppShell>
              <MovieDetails />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-list"
        element={
          <ProtectedRoute>
            <AppShell>
              <MyList />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute requireProfile={false}>
            <AppShell>
              <Settings />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
