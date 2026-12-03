import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import Reveal from '../components/sections/Reveal.jsx'

function ExperiencesPage() {
  usePageTitle('Experiences')
  const image = (src, width = 900) => cloudinaryTransform(src, { width, quality: 'auto', format: 'auto' })
  return (
    <>
      <PageHero image={cloudinaryImages.garden} eyebrow="Experiences" title="Moments with room to unfold." intro="Discover spaces for fresh air, family time, quiet leisure and conversation." />
      <section className="dedicated-section"><div className="dedicated-section__inner experience-grid">
        <Reveal className="experience-grid__feature"><HospitalityImage src={image(cloudinaryImages.garden)} alt="CHIVORA garden" /><h2>Garden Moments</h2><p>Move between calm outdoor perspectives and considered resort spaces.</p></Reveal>
        <Reveal className="experience-grid__card" delay={0.08}><HospitalityImage src={image(cloudinaryImages.golfGarden)} alt="Landscaped grounds at CHIVORA" /><h3>Landscaped Grounds</h3></Reveal>
        <Reveal className="experience-grid__card" delay={0.16}><HospitalityImage src={image(cloudinaryImages.kidsPlayArea)} alt="CHIVORA family play area" /><h3>Family Time</h3></Reveal>
      </div></section>
      <section className="dedicated-section dedicated-section--cream"><div className="dedicated-section__inner lounge-story"><Reveal><HospitalityImage src={image(cloudinaryImages.executiveLounge)} alt="CHIVORA executive lounge" /></Reveal><Reveal className="lounge-story__copy" delay={0.08}><span className="section-kicker">Executive Lounge</span><h2>Quietly connected.</h2><p>A refined setting for conversation, pause and private moments.</p><Link className="editorial-link" to="/contact">Enquire <ArrowRight aria-hidden="true" size={16} /></Link></Reveal></div></section>
    </>
  )
}

export default ExperiencesPage
