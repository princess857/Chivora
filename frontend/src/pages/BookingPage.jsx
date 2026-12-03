import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import PageHero from '../components/sections/PageHero.jsx'
import Reveal from '../components/sections/Reveal.jsx'

const today = new Date()
const toDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const schema = z.object({
  checkIn: z.string().min(1, 'Please select a check-in date.'),
  checkOut: z.string().min(1, 'Please select a check-out date.'),
  adults: z.coerce.number().int().min(1, 'At least one adult is required.'),
  children: z.coerce.number().int().min(0, 'Enter zero or more children.'),
  room: z.string().min(1, 'Please select a room category.'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().trim().min(6, 'Please enter a phone number.'),
  requests: z.string().trim().optional(),
}).refine((values) => new Date(values.checkOut) > new Date(values.checkIn), {
  path: ['checkOut'],
  message: 'Check-out must be after check-in.',
})

function BookingPage() {
  usePageTitle('Booking Enquiry')
  const { register, handleSubmit, control, formState: { errors, isSubmitSuccessful } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { adults: 2, children: 0, room: '' },
  })
  const checkIn = useWatch({ control, name: 'checkIn' })
  const onSubmit = () => {}
  return (
    <>
      <PageHero image={cloudinaryImages.presidentialRoom} eyebrow="Stay at CHIVORA" title="Prepare your booking enquiry." intro="Share your preferred stay details. This is a frontend preview and does not confirm availability or reservation." />
      <section className="dedicated-section"><Reveal className="dedicated-section__inner booking-page">
        <div className="booking-page__intro"><span className="section-kicker">Booking Enquiry</span><h2>Your stay, thoughtfully planned.</h2><p>No real-time availability is checked and no reservation is made through this page.</p></div>
        <form className="luxury-form luxury-form--booking" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="luxury-form__row">
            <div className="luxury-field"><label htmlFor="booking-check-in">Check-in</label><input id="booking-check-in" type="date" min={toDate(today)} {...register('checkIn')} />{errors.checkIn && <span>{errors.checkIn.message}</span>}</div>
            <div className="luxury-field"><label htmlFor="booking-check-out">Check-out</label><input id="booking-check-out" type="date" min={checkIn || toDate(today)} {...register('checkOut')} />{errors.checkOut && <span>{errors.checkOut.message}</span>}</div>
          </div>
          <div className="luxury-form__row">
            <div className="luxury-field"><label htmlFor="booking-adults">Adults</label><input id="booking-adults" type="number" min="1" step="1" {...register('adults')} />{errors.adults && <span>{errors.adults.message}</span>}</div>
            <div className="luxury-field"><label htmlFor="booking-children">Children</label><input id="booking-children" type="number" min="0" step="1" {...register('children')} />{errors.children && <span>{errors.children.message}</span>}</div>
          </div>
          <div className="luxury-field"><label htmlFor="booking-room">Preferred room category</label><select id="booking-room" {...register('room')}><option value="">Select a room</option><option value="Deluxe Room">Deluxe Room</option><option value="Family Room">Family Room</option><option value="Suite">Suite</option><option value="Presidential Room">Presidential Room</option></select>{errors.room && <span>{errors.room.message}</span>}</div>
          <div className="luxury-form__row">
            <div className="luxury-field"><label htmlFor="booking-name">Guest name</label><input id="booking-name" {...register('name')} />{errors.name && <span>{errors.name.message}</span>}</div>
            <div className="luxury-field"><label htmlFor="booking-email">Email</label><input id="booking-email" type="email" {...register('email')} />{errors.email && <span>{errors.email.message}</span>}</div>
          </div>
          <div className="luxury-field"><label htmlFor="booking-phone">Phone number</label><input id="booking-phone" type="tel" {...register('phone')} />{errors.phone && <span>{errors.phone.message}</span>}</div>
          <div className="luxury-field"><label htmlFor="booking-requests">Additional requests <em>optional</em></label><textarea id="booking-requests" rows="5" {...register('requests')} /></div>
          <button className="luxury-form__submit" type="submit">Submit Local Enquiry</button>
          {isSubmitSuccessful && <p className="luxury-form__status" role="status">Your enquiry passed local validation. It has not been sent and no reservation has been confirmed.</p>}
        </form>
      </Reveal></section>
    </>
  )
}

export default BookingPage
