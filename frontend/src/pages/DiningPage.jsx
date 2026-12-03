import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

function DiningPage() {
  usePageTitle('Dining')
  const image = (src, width = 900) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })
  return (
    <>
      <PageHero image={cloudinaryImages.diningHall} eyebrow="Dining" title="A table for memorable moments." intro="Elegant surroundings, thoughtful hospitality and flavours to discover at your own pace." />
      <section className="dedicated-section">
        <div className="dedicated-section__inner dining-story">
          <Reveal className="dining-story__copy"><span className="section-kicker">The Dining Experience</span><h2>Gather, savour, linger.</h2><p>CHIVORA dining brings a sense of occasion to everyday moments, with composed spaces for relaxed breakfasts, shared tables and intimate evenings.</p></Reveal>
          <Reveal className="dining-story__dish" delay={0.08}><HospitalityImage src={image(cloudinaryImages.signatureDishes)} alt="Signature dish presentation" /></Reveal>
          <Reveal className="dining-story__hall" delay={0.16}><HospitalityImage src={image(cloudinaryImages.diningHall, 700)} alt="CHIVORA dining hall" /></Reveal>
        </div>
      </section>
      <section className="dedicated-section dedicated-section--dark">
        <div className="dedicated-section__inner kitchen-story">
          <Reveal><HospitalityImage src={image(cloudinaryImages.kitchen)} alt="CHIVORA kitchen" /></Reveal>
          <Reveal className="kitchen-story__copy" delay={0.08}><span className="section-kicker section-kicker--light">From the Kitchen</span><h2>Craft in every detail.</h2><p>Behind every dining experience is a considered rhythm of preparation, presentation and warm service.</p></Reveal>
        </div>
      </section>
      <section className="dedicated-section">
        <div className="dedicated-section__inner bar-story">
          <Reveal className="bar-story__copy"><span className="section-kicker">The Bar</span><h2>An elegant evening begins here.</h2><p>Settle into a refined social atmosphere for conversation and a quiet pause at the end of the day.</p><Link className="editorial-link" to="/contact">Dining Enquiry <ArrowRight aria-hidden="true" size={16} /></Link></Reveal>
          <Reveal className="bar-story__image" delay={0.08}><HospitalityImage src={image(cloudinaryImages.bar)} alt="CHIVORA bar" /></Reveal>
        </div>
      </section>
    </>
  )
}

export default DiningPage
