import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

function WellnessPage() {
  usePageTitle('Wellness & Spa')
  const image = (src, width = 900) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })
  return (
    <>
      <PageHero image={cloudinaryImages.spa} eyebrow="Wellness & Spa" title="Restore your natural rhythm." intro="A serene setting for renewal, movement and quiet moments." />
      <section className="dedicated-section dedicated-section--cream">
        <div className="dedicated-section__inner wellness-story">
          <Reveal className="wellness-story__copy"><span className="section-kicker">Spa</span><h2>Space to breathe.</h2><p>Soft light, restorative surroundings and a calm sense of ritual invite guests to slow down and feel at ease.</p></Reveal>
          <Reveal className="wellness-story__image" delay={0.08}><HospitalityImage src={image(cloudinaryImages.spa)} alt="CHIVORA spa environment" /></Reveal>
        </div>
      </section>
      <section className="dedicated-section">
        <div className="dedicated-section__inner wellness-grid">
          <Reveal><HospitalityImage src={image(cloudinaryImages.swimmingPool)} alt="Swimming pool at CHIVORA" /><h3>Swimming Pool</h3><p>A refreshing perspective on rest and leisure.</p></Reveal>
          <Reveal delay={0.08}><HospitalityImage src={image(cloudinaryImages.gym)} alt="Fitness and gym area at CHIVORA" /><h3>Fitness</h3><p>Move with focus in a considered wellness environment.</p></Reveal>
        </div>
      </section>
      <section className="dedicated-cta dedicated-cta--forest"><Reveal><span className="eyebrow">Wellness Enquiry</span><h2>Make space for yourself.</h2><Link className="button-link" to="/contact">Speak With CHIVORA <ArrowRight aria-hidden="true" size={16} /></Link></Reveal></section>
    </>
  )
}

export default WellnessPage
