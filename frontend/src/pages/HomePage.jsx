import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages.js'
import { cloudinaryTransform } from '../utils/cloudinary.js'
import BookingSearch from '../components/sections/BookingSearch.jsx'
import HospitalityImage from '../components/sections/HospitalityImage.jsx'
import HomeNewsletter from '../components/sections/HomeNewsletter.jsx'
import Reveal from '../components/sections/Reveal.jsx'

const accommodationCards = [
  {
    title: 'Deluxe Rooms',
    image: cloudinaryImages.deluxeRoom,
    slug: 'deluxe',
    description:
      'A composed retreat balancing quiet comfort, warm detail and a sense of ease.',
  },
  {
    title: 'Suites',
    image: cloudinaryImages.suite,
    slug: 'suite',
    description:
      'An expansive expression of relaxed luxury, designed for unhurried stays.',
  },
  {
    title: 'Presidential Accommodation',
    image: cloudinaryImages.presidentialRoom,
    slug: 'presidential',
    description:
      'A distinguished residence for moments that deserve exceptional privacy.',
  },
  {
    title: 'Family Rooms',
    image: cloudinaryImages.familyRoom,
    slug: 'family',
    description:
      'A welcoming setting with room for shared moments and time together.',
  },
]

function HomePage() {
  return (
    <>
      <section className="home-hero grid items-center" aria-label="CHIVORA introduction">
        <HospitalityImage
          className="home-hero__image"
          src={cloudinaryTransform(cloudinaryImages.hero, {
            width: 1920,
            quality: 'auto',
            format: 'auto',
            position: 'center',
          })}
          fallbackSrc={cloudinaryTransform(cloudinaryImages.nightHero, {
            width: 1920,
            quality: 'auto',
            format: 'auto',
            position: 'center',
          })}
          alt="CHIVORA hotel exterior at dusk"
          fetchPriority="high"
          decoding="async"
          loading="eager"
        />
        <div className="home-hero__veil" aria-hidden="true" />
        <div className="home-hero__content">
          <span className="eyebrow">CHIVORA Luxury Hospitality</span>
          <h1>Beyond the Ordinary. Into the Extraordinary.</h1>
          <p className="home-hero__description">
            Discover a more thoughtful expression of luxury, where exceptional
            comfort and memorable experiences come together.
          </p>
          <div className="home-hero__actions">
            <Link className="button-link" to="/about">
              Explore CHIVORA
            </Link>
            <Link className="text-link" to="/booking">
              Book Your Stay
            </Link>
          </div>
        </div>
      </section>

      <BookingSearch />

      <section className="home-section accommodation-preview">
        <div className="home-section__inner">
          <Reveal className="section-heading">
            <div>
              <span className="section-kicker">Rooms &amp; Suites</span>
              <h2>Rest, beautifully considered.</h2>
            </div>
            <Link className="editorial-link" to="/accommodation">
              View Accommodation <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <div className="accommodation-grid">
            {accommodationCards.map((room, index) => (
              <Reveal
                className={`accommodation-card accommodation-card--${index + 1}`}
                delay={index * 0.07}
                key={room.title}
              >
                <Link to={`/accommodation/${room.slug}`} aria-label={`Explore ${room.title}`}>
                  <figure>
                    <HospitalityImage
                      src={cloudinaryTransform(room.image, {
                        width: index === 1 ? 760 : 620,
                        quality: 'auto',
                        format: 'auto',
                      })}
                      alt={`${room.title} at CHIVORA`}
                    />
                  </figure>
                  <div className="accommodation-card__copy">
                    <h3>{room.title}</h3>
                    <p>{room.description}</p>
                    <span className="editorial-link">
                      Explore Details <ArrowRight aria-hidden="true" size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section dining-preview">
        <div className="home-section__inner dining-preview__grid">
          <Reveal className="dining-preview__copy">
            <span className="section-kicker">Dining</span>
            <h2>Flavours guided by place and season.</h2>
            <p>
              From relaxed moments at the bar to considered dining in elegant
              surroundings, every CHIVORA table is designed to bring people together.
            </p>
            <Link className="editorial-link editorial-link--light" to="/dining">
              Discover Dining <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <Reveal className="dining-preview__feature" delay={0.08}>
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.signatureDishes, {
                width: 900,
                quality: 'auto',
                format: 'auto',
              })}
              alt="Signature cuisine presentation"
            />
          </Reveal>
          <Reveal className="dining-preview__support">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.diningHall, {
                width: 620,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA dining hall"
            />
          </Reveal>
          <Reveal className="dining-preview__small">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.kitchen, {
                width: 420,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA kitchen"
            />
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.bar, {
                width: 420,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA bar"
            />
          </Reveal>
        </div>
      </section>

      <section className="home-section wellness-preview">
        <div className="home-section__inner wellness-preview__grid">
          <Reveal className="wellness-preview__main">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.spa, {
                width: 900,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA spa"
            />
          </Reveal>
          <Reveal className="wellness-preview__copy" delay={0.08}>
            <span className="section-kicker">Wellness &amp; Spa</span>
            <h2>Restore your natural rhythm.</h2>
            <p>
              A serene environment for renewal, movement and quiet time—created
              around the belief that true luxury should leave you feeling restored.
            </p>
            <Link className="editorial-link" to="/wellness">
              Explore Wellness <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <Reveal className="wellness-preview__pool">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.swimmingPool, {
                width: 600,
                quality: 'auto',
                format: 'auto',
              })}
              alt="Swimming pool at CHIVORA"
            />
          </Reveal>
          <Reveal className="wellness-preview__gym">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.gym, {
                width: 420,
                quality: 'auto',
                format: 'auto',
              })}
              alt="Fitness facilities at CHIVORA"
            />
          </Reveal>
        </div>
      </section>

      <section className="home-section experiences-preview">
        <div className="home-section__inner">
          <Reveal className="section-heading">
            <div>
              <span className="section-kicker">Experiences</span>
              <h2>Moments to carry with you.</h2>
            </div>
            <Link className="editorial-link" to="/experiences">
              Explore Experiences <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <div className="experiences-grid">
            {[
              [cloudinaryImages.garden, 'CHIVORA garden', 'Garden moments'],
              [cloudinaryImages.golfGarden, 'Landscaped grounds at CHIVORA', 'A considered setting'],
              [cloudinaryImages.kidsPlayArea, 'CHIVORA family play area', 'Family time'],
            ].map(([image, alt, label], index) => (
              <Reveal
                className={`experience-card experience-card--${index + 1}`}
                delay={index * 0.07}
                key={alt}
              >
                <HospitalityImage
                  src={cloudinaryTransform(image, {
                    width: index === 0 ? 700 : 520,
                    quality: 'auto',
                    format: 'auto',
                  })}
                  alt={alt}
                />
                <span>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section events-preview">
        <div className="home-section__inner events-preview__grid">
          <Reveal className="events-preview__image">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.weddingHall, {
                width: 900,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA event and celebration hall"
            />
          </Reveal>
          <Reveal className="events-preview__copy" delay={0.08}>
            <span className="section-kicker">Events &amp; Celebrations</span>
            <h2>Bring significant moments to life.</h2>
            <p>
              From intimate celebrations to considered gatherings, begin a
              personal conversation about shaping an occasion with CHIVORA.
            </p>
            <Link className="button-link button-link--dark" to="/events">
              Discuss an Event
            </Link>
          </Reveal>
          <Reveal className="events-preview__conference">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.conferenceRoom, {
                width: 500,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA conference room"
            />
          </Reveal>
        </div>
      </section>

      <section className="home-section about-preview">
        <Reveal className="home-section__inner about-preview__grid">
          <div className="about-preview__copy">
            <span className="section-kicker">The CHIVORA Way</span>
            <h2>A place shaped for a deeper sense of wellbeing.</h2>
            <p>
              CHIVORA brings considered design, gracious hospitality and quietly
              memorable moments into one refined experience. Every detail invites
              you to arrive fully, move slowly and feel entirely at ease.
            </p>
            <Link className="editorial-link" to="/about">
              Explore Our Story <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="about-preview__images">
            <figure className="about-preview__main">
              <HospitalityImage
                src={cloudinaryTransform(cloudinaryImages.about, {
                  width: 900,
                  quality: 'auto',
                  format: 'auto',
                })}
                alt="A view of the CHIVORA property"
              />
            </figure>
            <div className="about-preview__secondary">
              <figure className="about-preview__aerial">
                <HospitalityImage
                  src={cloudinaryTransform(cloudinaryImages.aerialView, {
                    width: 520,
                    quality: 'auto',
                    format: 'auto',
                  })}
                  alt="Aerial view of the resort setting"
                />
              </figure>
              <figure className="about-preview__lobby">
                <HospitalityImage
                  src={cloudinaryTransform(cloudinaryImages.lobby, {
                    width: 520,
                    quality: 'auto',
                    format: 'auto',
                  })}
                  alt="Interior of the CHIVORA lobby"
                />
              </figure>
            </div>
          </div>
          <figure className="about-preview__hallway">
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.hallway, {
                width: 1440,
                quality: 'auto',
                format: 'auto',
              })}
              alt="A hallway within CHIVORA"
            />
          </figure>
        </Reveal>
      </section>

      <section className="home-section gallery-preview">
        <div className="home-section__inner">
          <Reveal className="section-heading">
            <div>
              <span className="section-kicker">The Property</span>
              <h2>One perspective, many moments.</h2>
            </div>
            <Link className="editorial-link" to="/gallery">
              View Full Gallery <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <div className="gallery-grid">
            {[
              [cloudinaryImages.lobby, 'CHIVORA lobby', 'gallery-tile--wide'],
              [cloudinaryImages.hallway, 'CHIVORA hallway', 'gallery-tile--tall'],
              [cloudinaryImages.aerialView, 'Aerial view of CHIVORA', 'gallery-tile--small'],
              [cloudinaryImages.executiveLounge, 'CHIVORA lounge', 'gallery-tile--small'],
            ].map(([image, alt, size], index) => (
              <Reveal className={`gallery-tile ${size}`} delay={index * 0.05} key={alt}>
                <HospitalityImage
                  src={cloudinaryTransform(image, {
                    width: size.includes('wide') ? 900 : 560,
                    quality: 'auto',
                    format: 'auto',
                  })}
                  alt={alt}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section offers-preview">
        <div className="home-section__inner offers-preview__grid">
          <Reveal className="offers-preview__copy">
            <span className="section-kicker">Special Offers</span>
            <h2>More reason to linger.</h2>
            <p>
              A considered collection of future stays and seasonal experiences
              is in preparation. Details will appear here once CHIVORA offers
              are confirmed.
            </p>
            <Link className="editorial-link" to="/offers">
              View Special Offers <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <Reveal className="offers-preview__image" delay={0.08}>
            <HospitalityImage
              src={cloudinaryTransform(cloudinaryImages.nightHero, {
                width: 900,
                quality: 'auto',
                format: 'auto',
              })}
              alt="CHIVORA at night"
            />
          </Reveal>
        </div>
      </section>

      <HomeNewsletter />
    </>
  )
}

export default HomePage
