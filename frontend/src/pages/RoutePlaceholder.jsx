import { useParams } from 'react-router-dom'

function RoutePlaceholder({ title }) {
  const { slug } = useParams()
  const pageTitle = slug
    ? slug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    : title

  return (
    <section className="route-placeholder">
      <span className="eyebrow">CHIVORA Luxury Hospitality</span>
      <h1>{pageTitle}</h1>
      <p>
        This page is part of the CHIVORA website foundation. Its experience and
        content will take shape in a future development phase.
      </p>
    </section>
  )
}

export default RoutePlaceholder
