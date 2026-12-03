import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
})

function HomeNewsletter() {
  const [notice, setNotice] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = () => {
    setNotice(
      'This preview is not connected to a mailing list. Your address has not been saved or sent.',
    )
    reset()
  }

  return (
    <section className="home-newsletter">
      <div className="home-newsletter__inner">
        <div>
          <span className="section-kicker section-kicker--light">Private Notes</span>
          <h2>Stay closer to CHIVORA.</h2>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label className="visually-hidden" htmlFor="home-newsletter-email">
            Email address
          </label>
          <input
            id="home-newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="Email address"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email
                ? 'home-newsletter-error'
                : 'home-newsletter-status'
            }
            {...register('email')}
          />
          <button type="submit" aria-label="Subscribe to CHIVORA updates">
            <ArrowRight aria-hidden="true" size={20} />
          </button>
        </form>
        {errors.email && (
          <p className="home-newsletter__error" id="home-newsletter-error">
            {errors.email.message}
          </p>
        )}
        <p
          className="home-newsletter__status"
          id="home-newsletter-status"
          role="status"
          aria-live="polite"
        >
          {notice}
        </p>
      </div>
    </section>
  )
}

export default HomeNewsletter
