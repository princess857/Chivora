import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

function AboutPage() {
  usePageTitle('About CHIVORA')
  const image = (src, width) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })

  return (
    <>
      <PageHero image={cloudinaryImages.about} eyebrow="The CHIVORA Way" title="A considered art of welcome." intro="A refined expression of place, comfort and gracious hospitality." />
      <section className="dedicated-section">
        <Reveal className="dedicated-section__inner about-intro">
          <span className="section-kicker">Our Identity</span>
          <h2>Luxury, distilled to what truly matters.</h2>
          <p>CHIVORA is conceived around thoughtful design, intuitive hospitality and moments of quiet ease. Our philosophy begins with a simple idea: every guest should feel fully welcomed, never overstated.</p>
        </Reveal>
      </section>
      <section className="dedicated-section dedicated-section--cream">
        <div className="dedicated-section__inner about-story">
          <Reveal className="about-story__image"><HospitalityImage src={image(cloudinaryImages.aerialView, 1000)} alt="Aerial perspective of the CHIVORA property" /></Reveal>
          <Reveal className="about-story__copy" delay={0.08}>
            <span className="section-kicker">The Property</span>
            <h2>Designed for presence.</h2>
            <p>Architectural spaces, restful interiors and considered details create an atmosphere that feels both distinctive and warmly familiar.</p>
          </Reveal>
        </div>
      </section>
      <section className="dedicated-section">
        <div className="dedicated-section__inner about-atmosphere">
          <Reveal><HospitalityImage src={image(cloudinaryImages.lobby, 900)} alt="CHIVORA lobby interior" /></Reveal>
          <Reveal delay={0.08}><HospitalityImage src={image(cloudinaryImages.hallway, 900)} alt="Elegant hallway at CHIVORA" /></Reveal>
          <Reveal className="about-atmosphere__copy" delay={0.16}>
            <span className="section-kicker">At Your Pace</span>
            <h2>Arrive fully. Linger longer.</h2>
            <p>From the first welcome to the quiet of a private retreat, CHIVORA brings a sense of calm to every part of the stay.</p>
            <Link className="editorial-link" to="/accommodation">Discover Accommodation <ArrowRight aria-hidden="true" size={16} /></Link>
          </Reveal>
        </div>
      </section>
      <section className="dedicated-cta">
        <Reveal><span className="eyebrow">Begin Your Journey</span><h2>Experience CHIVORA.</h2><Link className="button-link" to="/booking">Plan Your Stay</Link></Reveal>
      </section>
    </>
  )
}

export default AboutPage
