import { useEffect, useState } from "react";
import videoMan800 from "../assets/video-visit-man-800.webp";
import videoMan1600 from "../assets/video-visit-man-1600.webp";
import wave800 from "../assets/hero-video-call-wave-800.webp";
import wave1600 from "../assets/hero-video-call-wave-1600.webp";
import phoneSmile800 from "../assets/hero-phone-call-smile-800.webp";
import phoneSmile1600 from "../assets/hero-phone-call-smile-1600.webp";
import kitchen800 from "../assets/hero-phone-kitchen-800.webp";
import kitchen1600 from "../assets/hero-phone-kitchen-1600.webp";
import clinician800 from "../assets/hero-clinician-view-800.webp";
import clinician1600 from "../assets/hero-clinician-view-1600.webp";

// Stock photos from Unsplash, credited in the footer. The people are models,
// so every image is decorative and carries an empty alt. The four new ones
// were cropped to 6:5 when downloaded; the video-call photo is 3:2 and needs
// an object-position to keep both the man and his laptop in frame.
const PHOTOS = [
  { src800: videoMan800, src1600: videoMan1600, position: "55% 50%" },
  { src800: wave800, src1600: wave1600 },
  { src800: clinician800, src1600: clinician1600 },
  { src800: phoneSmile800, src1600: phoneSmile1600 },
  { src800: kitchen800, src1600: kitchen1600 },
];

const INTERVAL_MS = 6000;

// The hero photo frame: one photo at a time, crossfading every 6 seconds.
// With reduced motion it stays on the first photo.
export default function HeroPhotos() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) return undefined;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((i) => (i + 1) % PHOTOS.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <figure className="hero__photo">
      <div className="hero__photo-stack">
        {PHOTOS.map((p, i) => (
          <img
            key={p.src800}
            className={i === active ? "is-active" : undefined}
            src={p.src800}
            srcSet={`${p.src800} 800w, ${p.src1600} 1600w`}
            sizes="(max-width: 900px) 90vw, 540px"
            width="800"
            height="667"
            alt=""
            style={p.position ? { objectPosition: p.position } : undefined}
            fetchPriority={i === 0 ? "high" : undefined}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
      <figcaption>
        <span className="hero__photo-dot" aria-hidden="true" />
        Video visits from wherever you are
      </figcaption>
    </figure>
  );
}
