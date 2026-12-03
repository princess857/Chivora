import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

function EventsPage() {
  usePageTitle('Events & Celebrations')
  const image = (src, width = 1000) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })
  return (
    <>
      <PageHero image={cloudinaryImages.weddingHall} eyebrow="Events & Celebrations" title="For moments that matter." intro="Elegant settings and personal attention for significant occasions." />
      <section className="dedicated-section">
        <div className="dedicated-section__inner events-story">
          <Reveal className="events-story__copy"><span className="section-kicker">Weddings & Celebrations</span><h2>Begin with a beautiful setting.</h2><p>CHIVORA provides a sophisticated backdrop for celebrations shaped around the people gathered and the moments they share.</p></Reveal>
          <Reveal className="events-story__image" delay={0.08}><HospitalityImage src={image(cloudinaryImages.weddingHall)} alt="CHIVORA wedding and celebration hall" /></Reveal>
        </div>
      </section>
      <section className="dedicated-section dedicated-section--cream">
        <div className="dedicated-section__inner corporate-story">
          <Reveal><HospitalityImage src={image(cloudinaryImages.conferenceRoom)} alt="CHIVORA conference room" /></Reveal>
          <Reveal className="corporate-story__copy" delay={0.08}><span className="section-kicker">Corporate Events</span><h2>Meet with purpose.</h2><p>A refined environment for focused discussions, presentations and carefully considered gatherings.</p></Reveal>
        </div>
      </section>
      <section className="dedicated-cta"><Reveal><span className="eyebrow">Event Enquiry</span><h2>Let us shape the conversation.</h2><Link className="button-link" to="/contact">Discuss an Occasion <ArrowRight aria-hidden="true" size={16} /></Link></Reveal></section>
    </>
  )
}

export default EventsPage
