import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

const rooms = [
  ['Deluxe Room', 'deluxe-room', cloudinaryImages.deluxeRoom, 'A composed retreat balancing comfort and quiet detail.'],
  ['Family Room', 'family-room', cloudinaryImages.familyRoom, 'A welcoming setting for shared moments and unhurried stays.'],
  ['Suite', 'suite', cloudinaryImages.suite, 'An expansive expression of relaxed, considered luxury.'],
  ['Presidential Room', 'presidential-room', cloudinaryImages.presidentialRoom, 'A distinguished private residence of exceptional character.'],
]

function AccommodationPage() {
  usePageTitle('Accommodation')
  return (
    <>
      <PageHero image={cloudinaryImages.suite} eyebrow="Stay" title="Rest, beautifully considered." intro="Accommodation shaped around privacy, comfort and an enduring sense of calm." />
      <section className="dedicated-section">
        <div className="dedicated-section__inner room-list">
          {rooms.map(([title, slug, image, intro], index) => (
            <Reveal className={`room-list__item room-list__item--${index % 2 ? 'right' : 'left'}`} key={slug}>
              <HospitalityImage src={cloudinaryTransform(image, { width: 1100, quality: 'auto', format: 'auto' })} alt={`${title} at CHIVORA`} />
              <div className="room-list__copy">
                <span className="section-kicker">CHIVORA Accommodation</span>
                <h2>{title}</h2>
                <p>{intro}</p>
                <Link className="editorial-link" to={`/accommodation/${slug}`}>View Details <ArrowRight aria-hidden="true" size={16} /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export default AccommodationPage
