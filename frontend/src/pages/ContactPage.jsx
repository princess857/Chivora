import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, MapPin, Phone } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import Reveal from '../components/sections/Reveal.jsx'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  subject: z.string().min(1, 'Please select an enquiry type.'),
  message: z.string().trim().min(10, 'Please add a little more detail.'),
})

function ContactPage() {
  usePageTitle('Contact')
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm({ resolver: zodResolver(schema) })
  const onSubmit = () => {}
  return (
    <>
      <PageHero image={cloudinaryImages.lobby} eyebrow="Contact" title="We look forward to welcoming you." intro="Begin a conversation with the CHIVORA team." />
      <section className="dedicated-section"><div className="dedicated-section__inner contact-layout">
        <Reveal className="contact-details">
          <span className="section-kicker">Get in Touch</span><h2>Contact CHIVORA</h2>
          <p>Use the form to prepare an enquiry or contact CHIVORA directly using the details below.</p>
          <div className="contact-details__item"><MapPin aria-hidden="true" /><div><span>Address</span><p>Plot 18, Chivora Avenue, GRA Phase II, Port Harcourt, Rivers State, Nigeria.</p></div></div>
          <div className="contact-details__item"><Phone aria-hidden="true" /><div><span>Telephone</span><p><a href="tel:+2349000000000">+234 900 000 0000</a></p></div></div>
          <div className="contact-details__item"><Mail aria-hidden="true" /><div><span>Email</span><p><a href="mailto:chivoraresort.ph@gmail.com">chivoraresort.ph@gmail.com</a></p></div></div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.08}>
          <form className="luxury-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="luxury-form__row">
              <div className="luxury-field"><label htmlFor="contact-name">Name</label><input id="contact-name" {...register('name')} aria-invalid={Boolean(errors.name)} />{errors.name && <span>{errors.name.message}</span>}</div>
              <div className="luxury-field"><label htmlFor="contact-email">Email</label><input id="contact-email" type="email" {...register('email')} aria-invalid={Boolean(errors.email)} />{errors.email && <span>{errors.email.message}</span>}</div>
            </div>
            <div className="luxury-form__row">
              <div className="luxury-field"><label htmlFor="contact-phone">Phone <em>optional</em></label><input id="contact-phone" type="tel" {...register('phone')} /></div>
              <div className="luxury-field"><label htmlFor="contact-subject">Enquiry type</label><select id="contact-subject" {...register('subject')}><option value="">Select one</option><option>Accommodation</option><option>Dining</option><option>Wellness</option><option>Events</option><option>General enquiry</option></select>{errors.subject && <span>{errors.subject.message}</span>}</div>
            </div>
            <div className="luxury-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" rows="5" {...register('message')} aria-invalid={Boolean(errors.message)} />{errors.message && <span>{errors.message.message}</span>}</div>
            <button className="luxury-form__submit" type="submit">Prepare Enquiry</button>
            {isSubmitSuccessful && <p className="luxury-form__status" role="status">Your enquiry details passed local validation. This preview has not sent or stored the message.</p>}
          </form>
        </Reveal>
      </div></section>
    </>
  )
}

export default ContactPage
