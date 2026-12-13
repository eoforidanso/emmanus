import { Link } from "react-router-dom";
import {
  BOOKING_URL,
  PORTAL_URL,
  SERVICES,
  STEPS,
  TESTIMONIALS,
  CONDITIONS,
  INSURERS,
  PROVIDERS,
} from "../data";
import CrisisBanner from "../components/CrisisBanner";
import Reveal from "../components/Reveal";
import Breathe from "../components/Breathe";
import Portrait from "../components/Portrait";
import TestimonialCarousel from "../components/TestimonialCarousel";
import usePageMeta from "../usePageMeta";
import {
  IconShield,
  IconCalendar,
  IconCapsule,
  IconUser,
  IconFlask,
  IconEvaluation,
  IconTreatment,
  IconFollowUp,
  IconInsurance,
  IconTelehealth,
  IconTarget,
  IconLock,
  IconTrend,
} from "../components/icons";
import handsPhoto800 from "../assets/hands-800.webp";
import handsPhoto1600 from "../assets/hands-1600.webp";
import StockPhoto from "../components/StockPhoto";
import HeroPhotos from "../components/HeroPhotos";
import teenTalking800 from "../assets/teen-session-talking-800.webp";
import teenTalking1600 from "../assets/teen-session-talking-1600.webp";

const STEP_ICONS = [IconEvaluation, IconTreatment, IconFollowUp];

export default function Home() {
  usePageMeta();
  const doctor = PROVIDERS[0];

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1>
              Medication is half the work.{" "}
              <em>Skills are the other half.</em>
            </h1>
            <p>
              Psychiatric evaluation and medication management for adults and
              adolescents across Illinois — paired with the right therapy
              referral, and the same clinician at every visit.
            </p>
            <div className="hero__actions">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Book a Session <span className="btn__arrow" aria-hidden="true">→</span>
              </a>
              <Link to="/team" className="btn btn--ghost">
                Meet your clinician
              </Link>
            </div>
            <div className="hero__micro">
              <span>Most insurance accepted</span>
              <span aria-hidden="true">·</span>
              <span>Next-day appointments often available</span>
            </div>
            <div className="hero__rule" aria-hidden="true" />
          </div>
          <HeroPhotos />
        </div>
      </section>

      <div className="accent-bar" aria-hidden="true" />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head section-head--center">
              <span className="eyebrow">Availability &amp; insurance</span>
              <h2>Care that fits your schedule</h2>
            </div>
          </Reveal>
          <div className="grid-flow">
            <Reveal>
              <div className="card card--mini">
                <div className="card__icon"><IconCalendar /></div>
                <div>
                  <h3>Appointments within days</h3>
                  <p>Next-day visits are often available. Most new patients are seen within 1–3 days, not weeks or months.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="card card--mini">
                <div className="card__icon"><IconTelehealth /></div>
                <div>
                  <h3>Secure video sessions</h3>
                  <p>Every session runs on an encrypted, HIPAA-compliant platform — as private as a closed office door.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="card card--mini">
                <div className="card__icon"><IconShield /></div>
                <div>
                  <h3>Flexible scheduling</h3>
                  <p>Evening and weekend times available, built for busy professionals.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={270}>
              <div className="card card--mini">
                <div className="card__icon"><IconCapsule /></div>
                <div>
                  <h3>Same-day medication refills</h3>
                  <p>Request a routine refill from your patient portal and get same-day turnaround.</p>
                  <a
                    href={PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card__link"
                  >
                    Request a refill <span className="btn__arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={360}>
              <div className="card card--mini">
                <div className="card__icon"><IconUser /></div>
                <div>
                  <h3>Speak to a live rep</h3>
                  <p>Questions about scheduling or billing? A real person is a phone call away — no bots, no long hold times.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="insurers">
              <span className="insurers__label">
                <IconInsurance />
                Insurance &amp; payment
              </span>
              {INSURERS.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </Reveal>
          <div className="section-cta">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              Check availability <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          <div>
            <div className="stats__num">DNP</div>
            <div className="stats__label">Doctor of Nursing Practice, Rush University</div>
          </div>
          <div>
            <div className="stats__num">PMHNP-BC</div>
            <div className="stats__label">Board-certified psychiatric provider</div>
          </div>
          <div>
            <div className="stats__num">Next-day</div>
            <div className="stats__label">Appointments often available</div>
          </div>
          <div>
            <div className="stats__num">100%</div>
            <div className="stats__label">HIPAA-compliant telehealth across Illinois</div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <div className="section-head section-head--center">
              <span className="eyebrow">Patient portal</span>
              <h2>Your care, in one secure place</h2>
              <p>
                Every patient gets a private portal with their own medical
                record. Request refills, check in on how you’re doing, and see
                your progress between visits.
              </p>
            </div>
          </Reveal>
          <div className="grid-flow">
            <Reveal>
              <div className="card card--mini">
                <div className="card__icon"><IconLock /></div>
                <div>
                  <h3>Your own medical record</h3>
                  <p>Your medications, visit records and documents in one secure, HIPAA-protected portal, available whenever you need them.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="card card--mini">
                <div className="card__icon"><IconCapsule /></div>
                <div>
                  <h3>Refills in a few taps</h3>
                  <p>Request a refill straight from your medication list and choose the pharmacy it goes to. It goes straight to your provider.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="card card--mini">
                <div className="card__icon"><IconTrend /></div>
                <div>
                  <h3>See your progress</h3>
                  <p>Short check-ins for mood (PHQ-9), anxiety (GAD-7) and trauma (PCL-5). Your previous scores stay in the portal, so you and your clinician can see how you’re improving.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="section-cta">
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              Open the patient portal <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="divider" aria-hidden="true" />
          <Reveal>
            <div className="media-head">
              <div className="section-head">
                <span className="eyebrow">Conditions we treat</span>
                <h2>Whatever you’re carrying, you don’t have to carry it alone</h2>
                <p>
                  Evidence-based assessment and treatment across the concerns
                  people most often bring to telehealth.
                </p>
              </div>
              <StockPhoto src800={handsPhoto800} src1600={handsPhoto1600} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="specialty-grid">
              {CONDITIONS.map((c) => (
                <div className="specialty-card" key={c.label}>
                  <div className="specialty-card__icon">
                    <c.icon />
                  </div>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="callout-line">
              <span className="callout-line__icon"><IconTarget /></span>
              <p>
                <strong>A note for men:</strong> you’re statistically far less
                likely to seek mental health care — often because of stigma,
                or simply not knowing where to start. Dr. Ofori-Danso works
                with men on stress, anger, anxiety, relationship strain, and
                burnout, directly and without judgment. You don’t need the
                right words yet.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Why Emmanus</span>
              <h2>A different kind of practice</h2>
            </div>
          </Reveal>
          <div className="grid-2">
            <Reveal>
              <div className="card card--pillar">
                <div className="card__icon"><IconCapsule /></div>
                <h3>Pills and Skills</h3>
                <p>
                  Medication can steady the ground; therapy teaches you to
                  walk it. Dr. Ofori-Danso manages your medication and
                  connects you with a therapist, because each works better
                  with the other.
                </p>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="card card--pillar">
                <div className="card__icon"><IconUser /></div>
                <h3>One clinician who knows you</h3>
                <p>
                  No rotating faces, no re-telling your story. Every visit is
                  with Dr. Ofori-Danso — continuity that compounds into
                  better care.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="card card--pillar">
                <div className="card__icon"><IconFlask /></div>
                <h3>Evidence over guesswork</h3>
                <p>
                  Measurement-informed treatment, conservative prescribing,
                  and GeneSight® testing where necessary — decisions guided
                  by data, explained in plain language.
                </p>
              </div>
            </Reveal>
            <Reveal delay={270}>
              <div className="card card--pillar">
                <div className="card__icon"><IconTrend /></div>
                <h3>Progress you can measure</h3>
                <p>
                  Regular check-ins in your patient portal (PHQ-9 for mood,
                  GAD-7 for anxiety, PCL-5 for trauma) record how your
                  symptoms change over time. You see your scores, and your
                  treatment adjusts to real results.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="spotlight">
              <div
                className="spotlight__portrait"
                style={{ background: `linear-gradient(150deg, ${doctor.color}, var(--green-900))` }}
              >
                {doctor.photo ? (
                  <Portrait src={doctor.photo} alt={`Portrait of ${doctor.name}`} />
                ) : (
                  <span aria-hidden="true">{doctor.initials}</span>
                )}
              </div>
              <div>
                <span className="eyebrow">Your clinician</span>
                <h2>{doctor.name}</h2>
                <div className="provider__role">{doctor.role}</div>
                <p className="spotlight__bio">{doctor.bio}</p>
                <ul className="spotlight__creds">
                  <li>Board-certified psychiatric-mental health NP</li>
                  <li>Doctor of Nursing Practice (DNP), Rush University</li>
                  <li>Teaches weekly at Rush as a clinical instructor</li>
                  <li>
                    Practices &ldquo;Pills and Skills&rdquo; — therapy recommended
                    alongside medication for lasting results
                  </li>
                  <li>Same trusted clinician at every visit — no re-telling your story</li>
                </ul>
                <Link to="/team" className="btn btn--ghost">
                  Read the full bio{" "}
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <div className="philosophy">
              <span className="eyebrow">Treatment philosophy</span>
              <blockquote className="philosophy__quote">
                &ldquo;I teach at Rush one day a week. It keeps me honest — I
                practice the way I&rsquo;d want my students to practice:
                current evidence, explained in plain language, and never in a
                hurry.&rdquo;
              </blockquote>
              <cite className="philosophy__cite">
                Dr. Emmanuel Ofori-Danso, DNP
              </cite>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="media-head">
              <div className="section-head">
                <span className="eyebrow">What we offer</span>
                <h2>Care for every season of life</h2>
                <p>
                  Psychiatric evaluation, medication management, and care for
                  teens — all over secure video, with a therapy referral when
                  it will help.
                </p>
              </div>
              <StockPhoto src800={teenTalking800} src1600={teenTalking1600} height="450" />
            </div>
          </Reveal>
          <div className="grid-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="card">
                  <div className="card__icon"><s.icon /></div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="card__meta">{s.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn btn--ghost">
              Explore all services{" "}
              <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            {/* The video-call photo moved up to the hero, so this heading
                stands alone rather than repeat it. */}
            <div className="section-head">
              <span className="eyebrow">How it works</span>
              <h2>Getting started is simple</h2>
            </div>
          </Reveal>
          <div className="steps">
            {STEPS.map((step, i) => {
              const StepIcon = STEP_ICONS[i];
              return (
                <Reveal key={step.title} delay={i * 90}>
                  <div className="step">
                    <div className="step__top">
                      <div className="step__num">0{i + 1}</div>
                      <div className="card__icon"><StepIcon /></div>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={120}>
            <div className="section-cta">
              <Link to="/how-booking-works" className="btn btn--ghost">
                See exactly how booking works{" "}
                <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2 grid-2--centered">
            <Reveal>
              <div className="section-head section-head--flush">
                <span className="eyebrow">Take a breath</span>
                <h2>Feeling overwhelmed right now?</h2>
                <p>
                  Box breathing is a simple technique used to settle the
                  nervous system: breathe in for 4, hold for 4, out for 4,
                  hold for 4. Try a round while you’re here.
                </p>
                <Link to="/resources" className="btn btn--ghost">
                  Explore all free tools{" "}
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Breathe />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--flush">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Patient experience</span>
              <h2>Trusted by people like you</h2>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <TestimonialCarousel items={TESTIMONIALS} />
          </Reveal>
        </div>
      </section>

      <section className="section section--flush">
        <div className="container">
          <Reveal>
            <div className="cta">
              <h2>Ready to take the first step?</h2>
              <p>
                Pick a time that works and book it directly — no referral, no
                account needed, and next-day appointments are often available.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--light"
              >
                Book a Session
              </a>
            </div>
          </Reveal>
          <div className="notice--spaced">
            <CrisisBanner />
          </div>
        </div>
      </section>
    </>
  );
}
