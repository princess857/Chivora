import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import AccommodationPage from './pages/AccommodationPage.jsx'
import AccommodationDetailPage from './pages/AccommodationDetailPage.jsx'
import DiningPage from './pages/DiningPage.jsx'
import WellnessPage from './pages/WellnessPage.jsx'
import ExperiencesPage from './pages/ExperiencesPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import OffersPage from './pages/OffersPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import './App.css'

const pageRoutes = [
  ['about', <AboutPage />],
  ['accommodation', <AccommodationPage />],
  ['dining', <DiningPage />],
  ['wellness', <WellnessPage />],
  ['experiences', <ExperiencesPage />],
  ['events', <EventsPage />],
  ['gallery', <GalleryPage />],
  ['offers', <OffersPage />],
  ['contact', <ContactPage />],
  ['booking', <BookingPage />],
]

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        {pageRoutes.map(([path, element]) => (
          <Route
            key={path}
            path={path}
            element={element}
          />
        ))}
        <Route
          path="accommodation/:slug"
          element={<AccommodationDetailPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App