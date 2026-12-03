import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow">404 · Page not found</span>
      <h1>We can guide you back.</h1>
      <p>The address may have changed, or the page may no longer be here.</p>
      <Link className="not-found__link" to="/">
        Return to CHIVORA
      </Link>
    </section>
  )
}

export default NotFoundPage
