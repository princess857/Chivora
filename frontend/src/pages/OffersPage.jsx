import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

function OffersPage() {
  usePageTitle('Special Offers')
  const image = (src, width = 1000) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })
  return (
    <>
      <PageHero image={cloudinaryImages.nightHero} eyebrow="Special Offers" title="More reason to linger." intro="A refined collection of future CHIVORA experiences, being prepared with care." />
      <section className="dedicated-section"><div className="dedicated-section__inner offers-intro">
        <Reveal><span className="section-kicker">Future Stays</span><h2>Thoughtful stays begin here.</h2><p>No confirmed promotions or offers are published at this time. This editable introduction is ready for verified package details when they become available.</p></Reveal>
        <Reveal className="offers-intro__image" delay={0.08}><HospitalityImage src={image(cloudinaryImages.suite)} alt="Suite at CHIVORA" /></Reveal>
      </div></section>
      <section className="dedicated-section dedicated-section--cream"><div className="dedicated-section__inner offers-preview-layout">
        {[
          ['A Stay Considered', cloudinaryImages.presidentialRoom, 'An editable featured-stay narrative for future, verified offers.'],
          ['Time Together', cloudinaryImages.familyRoom, 'An editable experience for future seasonal or family stays.'],
        ].map(([title, src, text], index) => (
          <Reveal className="offer-card" key={title} delay={index * 0.08}>
            <HospitalityImage src={image(src, 700)} alt={`${title} offer preview`} />
            <div><span className="section-kicker">Offer Preview</span><h3>{title}</h3><p>{text}</p><Link className="editorial-link" to="/booking">Make an Enquiry <ArrowRight aria-hidden="true" size={16} /></Link></div>
          </Reveal>
        ))}
      </div></section>
    </>
  )
}

export default OffersPage
