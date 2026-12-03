import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CalendarDays, ChevronDown, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(today.getDate() + 1)

const toDateInput = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const bookingSchema = z
  .object({
    checkIn: z.string().min(1, 'Please select a check-in date.'),
    checkOut: z.string().min(1, 'Please select a check-out date.'),
    adults: z.string().regex(/^[1-9]\d*$/, 'Enter a whole number of adults.'),
    children: z.string().regex(/^(0|[1-9]\d*)$/, 'Enter a whole number of children.'),
    accommodation: z.string(),
  })
  .refine(
    ({ checkIn, checkOut }) =>
      Boolean(checkIn && checkOut) && new Date(checkOut) > new Date(checkIn),
    {
      path: ['checkOut'],
      message: 'Check-out must be after check-in.',
    },
  )

function BookingSearch() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      checkIn: '',
      checkOut: '',
      adults: '2',
      children: '0',
      accommodation: 'Any accommodation',
    },
  })
  const checkInDate = useWatch({ control, name: 'checkIn' })

  const onSubmit = () => {
    navigate('/booking')
  }

  return (
    <section className="booking-search" aria-label="Booking search">
      <form className="booking-search__form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="booking-field">
          <label htmlFor="check-in">Check-in</label>
          <div className="booking-field__control">
            <CalendarDays aria-hidden="true" size={16} />
            <input
              id="check-in"
              type="date"
              min={toDateInput(today)}
              aria-invalid={Boolean(errors.checkIn)}
              aria-describedby={errors.checkIn ? 'check-in-error' : undefined}
              {...register('checkIn')}
            />
          </div>
          {errors.checkIn && (
            <span className="booking-field__error" id="check-in-error">
              {errors.checkIn.message}
            </span>
          )}
        </div>

        <div className="booking-field">
          <label htmlFor="check-out">Check-out</label>
          <div className="booking-field__control">
            <CalendarDays aria-hidden="true" size={16} />
            <input
              id="check-out"
              type="date"
              min={checkInDate || toDateInput(tomorrow)}
              aria-invalid={Boolean(errors.checkOut)}
              aria-describedby={errors.checkOut ? 'check-out-error' : undefined}
              {...register('checkOut')}
            />
          </div>
          {errors.checkOut && (
            <span className="booking-field__error" id="check-out-error">
              {errors.checkOut.message}
            </span>
          )}
        </div>

        <div className="booking-field booking-field--select">
          <label htmlFor="adults">Adults</label>
          <div className="booking-field__control">
            <input
              id="adults"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              aria-invalid={Boolean(errors.adults)}
              aria-describedby={errors.adults ? 'adults-error' : undefined}
              {...register('adults')}
            />
          </div>
          {errors.adults && (
            <span className="booking-field__error" id="adults-error">
              {errors.adults.message}
            </span>
          )}
        </div>

        <div className="booking-field booking-field--select">
          <label htmlFor="children">Children</label>
          <div className="booking-field__control">
            <input
              id="children"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              aria-invalid={Boolean(errors.children)}
              aria-describedby={errors.children ? 'children-error' : undefined}
              {...register('children')}
            />
          </div>
          {errors.children && (
            <span className="booking-field__error" id="children-error">
              {errors.children.message}
            </span>
          )}
        </div>

        <div className="booking-field booking-field--accommodation">
          <label htmlFor="accommodation">Preferred accommodation</label>
          <div className="booking-field__control">
            <select id="accommodation" {...register('accommodation')}>
              <option>Any accommodation</option>
              <option>Deluxe Room</option>
              <option>Suite</option>
              <option>Family Room</option>
              <option>Presidential Accommodation</option>
            </select>
            <ChevronDown aria-hidden="true" size={15} />
          </div>
        </div>

        <button className="booking-search__button" type="submit">
          <Search aria-hidden="true" size={17} />
          <span>Check Availability</span>
        </button>
      </form>
      <p className="booking-search__note">
        This is a preview availability enquiry. No availability or reservation is confirmed.
      </p>
    </section>
  )
}

export default BookingSearch
