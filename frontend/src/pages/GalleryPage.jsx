import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'

const gallery = [
  ['Architecture', cloudinaryImages.about, 'CHIVORA property'],
  ['Architecture', cloudinaryImages.aerialView, 'Aerial view of CHIVORA'],
  ['Architecture', cloudinaryImages.lobby, 'CHIVORA lobby'],
  ['Architecture', cloudinaryImages.hallway, 'CHIVORA hallway'],
  ['Accommodation', cloudinaryImages.deluxeRoom, 'Deluxe room'],
  ['Accommodation', cloudinaryImages.suite, 'Suite'],
  ['Accommodation', cloudinaryImages.familyRoom, 'Family room'],
  ['Accommodation', cloudinaryImages.presidentialRoom, 'Presidential room'],
  ['Accommodation', cloudinaryImages.presidentialBathroom, 'Presidential bathroom'],
  ['Dining', cloudinaryImages.diningHall, 'Dining hall'],
  ['Dining', cloudinaryImages.signatureDishes, 'Signature cuisine'],
  ['Dining', cloudinaryImages.kitchen, 'CHIVORA kitchen'],
  ['Dining', cloudinaryImages.bar, 'CHIVORA bar'],
  ['Wellness', cloudinaryImages.spa, 'CHIVORA spa'],
  ['Wellness', cloudinaryImages.swimmingPool, 'Swimming pool'],
  ['Wellness', cloudinaryImages.gym, 'Fitness area'],
  ['Experiences', cloudinaryImages.garden, 'CHIVORA garden'],
  ['Experiences', cloudinaryImages.golfGarden, 'Landscaped grounds'],
  ['Experiences', cloudinaryImages.kidsPlayArea, 'Family play area'],
  ['Experiences', cloudinaryImages.executiveLounge, 'Executive lounge'],
  ['Events', cloudinaryImages.weddingHall, 'Wedding and event hall'],
  ['Events', cloudinaryImages.conferenceRoom, 'Conference room'],
]

function GalleryPage() {
  usePageTitle('Gallery')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)
  const categories = ['All', 'Architecture', 'Accommodation', 'Dining', 'Wellness', 'Experiences', 'Events']
  const filtered = gallery.map((item, index) => ({ item, index })).filter(({ item }) => activeCategory === 'All' || item[0] === activeCategory)
  const active = activeIndex === null ? null : filtered[activeIndex]?.item

  const close = () => setActiveIndex(null)
  const move = (direction) => setActiveIndex((current) => (current + direction + filtered.length) % filtered.length)

  useEffect(() => {
    if (activeIndex === null) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1 + filtered.length) % filtered.length)
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + filtered.length) % filtered.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', handleKey) }
  }, [activeIndex, filtered.length])

  return (
    <>
      <PageHero image={cloudinaryImages.hero} eyebrow="The Property" title="A collection of moments." intro="Explore the architecture, interiors and experiences that shape CHIVORA." />
      <section className="dedicated-section gallery-page">
        <div className="dedicated-section__inner">
          <div className="gallery-filters" role="group" aria-label="Filter gallery">{categories.map((category) => <button type="button" className={activeCategory === category ? 'gallery-filter--active' : ''} key={category} onClick={() => { setActiveCategory(category); setActiveIndex(null) }}>{category}</button>)}</div>
          <div className="gallery-editorial">
            {filtered.map(({ item }, index) => (
              <button className={`gallery-editorial__item gallery-editorial__item--${index % 7}`} type="button" key={`${item[1]}-${index}`} onClick={() => setActiveIndex(index)} aria-label={`Open ${item[2]} image`}>
                <HospitalityImage src={cloudinaryTransform(item[1], { width: 900, quality: 'auto', format: 'auto' })} alt={item[2]} />
                <span>{item[2]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {active && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={active[2]}>
          <button className="gallery-lightbox__close" type="button" onClick={close} aria-label="Close gallery"><X aria-hidden="true" /></button>
          <button className="gallery-lightbox__nav gallery-lightbox__prev" type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft aria-hidden="true" /></button>
          <HospitalityImage src={cloudinaryTransform(active[1], { width: 1600, quality: 'auto', format: 'auto' })} alt={active[2]} loading="eager" />
          <button className="gallery-lightbox__nav gallery-lightbox__next" type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight aria-hidden="true" /></button>
          <p>{active[2]}</p>
        </div>
      )}
    </>
  )
}

export default GalleryPage
