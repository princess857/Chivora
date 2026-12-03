import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { socialLinks } from '../../data/socialLinks.js'
import './Footer.css'

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
})

const footerGroups = [
  {
    title: 'Explore',
    links: [
      ['Home', '/'],
      ['About', '/about'],
      ['Experiences', '/experiences'],
      ['Gallery', '/gallery'],
      ['Special Offers', '/offers'],
    ],
  },
  {
    title: 'Accommodation',
    links: [
      ['Accommodation', '/accommodation'],
      ['Deluxe Rooms', '/accommodation/deluxe'],
      ['Suites', '/accommodation/suite'],
      ['Presidential Accommodation', '/accommodation/presidential'],
    ],
  },
  {
    title: 'Dining & Wellness',
    links: [
      ['Dining', '/dining'],
      ['Bar', '/dining'],
      ['Wellness & Spa', '/wellness'],
      ['Fitness', '/wellness'],
    ],
  },
  {
    title: 'Guest Services',
    links: [
      ['Booking Enquiry', '/booking'],
      ['Events & Celebrations', '/events'],
      ['Contact', '/contact'],
    ],
  },
]

const legalLabels = [
  'Privacy Policy',
  'Terms & Conditions',
  'Cookie Policy',
  'Sitemap',
]

function Footer() {
  const [notice, setNotice] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '' },
  })

  const onSubscribe = () => {
    setNotice(
      'This preview is not connected to a mailing list. Your address has not been saved or sent.',
    )
    reset()
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <section className="footer-brand" aria-label="CHIVORA">
          <Link className="footer-brand__wordmark" to="/">
            <img
              src="/images/brand/chivora-logo.svg"
              alt="CHIVORA Luxury Hospitality"
            />
          </Link>
          <p className="footer-brand__statement">
            A considered expression of place, presence and the art of feeling
            entirely at ease.
          </p>
          <div className="footer-socials" aria-label="Social media">
            {socialLinks.map(({ label, href, Icon }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon aria-hidden="true" size={17} strokeWidth={1.5} />
                </a>
              ) : (
                <span
                  key={label}
                  className="footer-socials__unconfigured"
                  aria-label={`${label} link not configured`}
                  title={`${label} link not configured`}
                >
                  <Icon aria-hidden="true" size={17} strokeWidth={1.5} />
                </span>
              ),
            )}
          </div>
        </section>

        {footerGroups.map(({ title, links }) => (
          <nav className="footer-column" aria-label={title} key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([label, to]) => (
                <li key={`${label}-${to}`}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <section className="footer-contact">
          <h2>Contact</h2>
          <address>
            <span>Plot 18, Chivora Avenue, GRA Phase II, Port Harcourt, Rivers State, Nigeria.</span>
            <a href="tel:+2349000000000">+234 900 000 0000</a>
            <a href="mailto:chivoraresort.ph@gmail.com">chivoraresort.ph@gmail.com</a>
          </address>
          <div className="footer-newsletter">
            <h3>Notes from CHIVORA</h3>
            <p>Occasional news and considered offers, delivered with care.</p>
            <form
              className="footer-newsletter__form"
              onSubmit={handleSubmit(onSubscribe)}
              noValidate
            >
              <label className="visually-hidden" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'footer-email-error' : 'footer-newsletter-status'
                }
                {...register('email')}
              />
              <button type="submit" disabled={isSubmitting}>
                <span className="visually-hidden">Subscribe</span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </button>
            </form>
            {errors.email && (
              <p className="footer-newsletter__error" id="footer-email-error">
                {errors.email.message}
              </p>
            )}
            <p
              className="footer-newsletter__status"
              id="footer-newsletter-status"
              role="status"
              aria-live="polite"
            >
              {notice}
            </p>
          </div>
        </section>
      </div>

      <div className="site-footer__bottom">
        <p className="footer-copyright">
          © {new Date().getFullYear()} CHIVORA Luxury Hospitality
        </p>
        <div className="footer-legal" aria-label="Legal information">
          {legalLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <button
          className="footer-back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span>Back to top</span>
          <ArrowUp aria-hidden="true" size={15} />
        </button>
      </div>
    </footer>
  )
}

export default Footer
