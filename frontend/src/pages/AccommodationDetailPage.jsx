import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

const rooms = {
  deluxe: { title: 'Deluxe Room', image: cloudinaryImages.deluxeRoom, gallery: [cloudinaryImages.lobby, cloudinaryImages.hallway] },
  family: { title: 'Family Room', image: cloudinaryImages.familyRoom, gallery: [cloudinaryImages.kidsPlayArea, cloudinaryImages.lobby] },
  suite: { title: 'Suite', image: cloudinaryImages.suite, gallery: [cloudinaryImages.presidentialBathroom, cloudinaryImages.lobby] },
  presidential: { title: 'Presidential Room', image: cloudinaryImages.presidentialRoom, gallery: [cloudinaryImages.presidentialBathroom, cloudinaryImages.executiveLounge] },
  'deluxe-room': { title: 'Deluxe Room', image: cloudinaryImages.deluxeRoom, gallery: [cloudinaryImages.lobby, cloudinaryImages.hallway] },
  'family-room': { title: 'Family Room', image: cloudinaryImages.familyRoom, gallery: [cloudinaryImages.kidsPlayArea, cloudinaryImages.lobby] },
  'presidential-room': { title: 'Presidential Room', image: cloudinaryImages.presidentialRoom, gallery: [cloudinaryImages.presidentialBathroom, cloudinaryImages.executiveLounge] },
}

function AccommodationDetailPage() {
  const { slug } = useParams()
  const room = rooms[slug]
  usePageTitle(room?.title || 'Accommodation')
  if (!room) return <section className="route-placeholder"><h1>Accommodation</h1><p>This accommodation category is not available.</p></section>
  const transform = (src, width = 900) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })

  return (
    <>
      <PageHero image={room.image} eyebrow="CHIVORA Accommodation" title={room.title} intro="A private retreat, composed with warmth and quiet elegance." />
      <section className="dedicated-section">
        <div className="dedicated-section__inner room-detail">
          <Reveal className="room-detail__copy">
            <Link className="editorial-link" to="/accommodation"><ArrowLeft aria-hidden="true" size={16} /> All Accommodation</Link>
            <h2>A room to settle into.</h2>
            <p>Thoughtful interiors, beautiful perspectives and an attentive sense of comfort create a setting for restful stays and memorable moments.</p>
            <Link className="button-link button-link--dark" to="/booking">Make an Enquiry</Link>
          </Reveal>
          <Reveal className="room-detail__gallery" delay={0.08}>
            {room.gallery.map((image) => <HospitalityImage key={image} src={transform(image)} alt={`Interior view for ${room.title}`} />)}
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default AccommodationDetailPage
