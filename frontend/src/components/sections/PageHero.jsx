import HospitalityImage from './HospitalityImage.jsx'
import { cloudinaryTransform } from '../../utils/cloudinary.js'

function PageHero({
  image,
  eyebrow,
  title,
  intro,
  position = 'center',
  children,
}) {
  return (
    <section className="page-hero" aria-label={title}>
      <HospitalityImage
        className="page-hero__image"
        src={cloudinaryTransform(image, {
          width: 1920,
          quality: 'auto',
          format: 'auto',
          position,
        })}
        alt={`${title} at CHIVORA`}
        loading="eager"
        fetchPriority="high"
      />
      <div className="page-hero__veil" aria-hidden="true" />
      <div className="page-hero__content">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </section>
  )
}

export default PageHero
