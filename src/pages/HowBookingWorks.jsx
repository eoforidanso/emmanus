import { BOOKING_URL } from "../data";
import Reveal from "../components/Reveal";
import CrisisBanner from "../components/CrisisBanner";
import usePageMeta from "../usePageMeta";
import {
  IconCalendar,
  IconUser,
  IconTelehealth,
  IconMail,
} from "../components/icons";
import StockPhoto from "../components/StockPhoto";
import videoWoman800 from "../assets/video-visit-woman-800.webp";
import videoWoman1600 from "../assets/video-visit-woman-1600.webp";

const STEPS = [
  {
    icon: IconCalendar,
    title: "Pick a time that works",
    text: "No account needed to look — see real-time availability, including evenings, with next-day appointments often open. Choose a free 15-minute consultation or a full first visit.",
  },
  {
    icon: IconUser,
    title: "Confirm with a few details",
    text: "Name, date of birth, email, and phone — about 30 seconds. That confirms your time and sets up your secure patient portal in one step.",
  },
  {
    icon: IconTelehealth,
    title: "Meet Dr. Ofori-Danso on video",
    text: "You’ll get a secure link by email. Join from a quiet, private spot on your phone or computer — no downloads or office visits.",
  },
];

const CHECKLIST = [
  "Photo ID",
  "Insurance card (or plan to self-pay)",
  "A list of current medications and doses, if any",
  "Anything you want to make sure gets discussed",
];

export default function HowBookingWorks() {
  usePageMeta();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">How Booking Works</span>
          <h1>Three steps, and the first one takes 30 seconds</h1>
          <p>
            Not sure what happens after you click “Book a Session”? Here’s
            the whole process, start to finish — no surprises.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="media-head">
              <div className="section-head">
                <span className="eyebrow">Step by step</span>
                <h2>What booking actually looks like</h2>
              </div>
              <StockPhoto src800={videoWoman800} src1600={videoWoman1600} />
            </div>
          </Reveal>
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="step">
                  <div className="step__num">0{i + 1}</div>
                  <div className="card__icon"><s.icon /></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="section-cta">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                See Available Times <span className="btn__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="notice notice--spaced" role="note">
              <span className="notice__icon"><IconMail /></span>
              <span>
                <strong>Look for &ldquo;Clarity EHR&rdquo;.</strong> Your
                booking confirmation, appointment reminders, and patient
                portal invite come through Clarity EHR, the secure patient
                portal Emmanus Wellness uses. Our appointment texts begin
                &ldquo;Clarity EHR&rdquo;, so you&rsquo;ll know they&rsquo;re
                from us.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "start" }}>
            <Reveal>
              <div>
                <span className="eyebrow">Before your first visit</span>
                <h2 style={{ fontSize: "1.7rem", margin: "10px 0 16px" }}>
                  Good to have ready
                </h2>
                <ul className="profile__list">
                  {CHECKLIST.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <span className="eyebrow">What the first visit is like</span>
                <h2 style={{ fontSize: "1.7rem", margin: "10px 0 16px" }}>
                  A conversation, not an interrogation
                </h2>
                <p style={{ color: "var(--ink-soft)" }}>
                  Your first appointment is a 60-minute evaluation. Dr.
                  Ofori-Danso will ask about what brings you in, your history,
                  sleep, stress, and goals — at your pace, with no judgment.
                  You’ll leave with a plan you helped shape: medication
                  management, a referral for therapy, both together
                  (&ldquo;Pills and Skills&rdquo;), or simply a next check-in.
                </p>
                <p style={{ color: "var(--ink-soft)", marginTop: 12 }}>
                  Cost questions? Most major insurance is accepted, and
                  self-pay is available with sliding-scale spots for those
                  who qualify.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="notice--spaced">
            <CrisisBanner />
          </div>
        </div>
      </section>
    </>
  );
}
