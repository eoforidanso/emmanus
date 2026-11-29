// One source for each page's title and description. usePageMeta reads it in
// the browser, and scripts/postbuild.js bakes the same values into each
// route's static index.html — so search engines and link previews see the
// right page before any JavaScript runs.
//
// Plain data only: postbuild imports this file in Node, so no JSX or asset
// imports here. `source` is the page module, used to preload its code.

export const SITE = "Emmanus Wellness";
export const SITE_URL = "https://emmanuswellness.com";
export const DEFAULT_TITLE = `${SITE} | Telehealth Mental Health Care`;
export const DEFAULT_DESC =
  "Emmanus Wellness — compassionate mental health care through secure telehealth. Therapy, psychiatry, and wellness support from wherever you are.";

export const PAGE_META = {
  "/": {
    title: null,
    // Same as the description in index.html.
    description:
      "Emmanus Wellness — psychiatric evaluation and medication management by secure telehealth across Illinois, with Dr. Emmanuel Ofori-Danso, DNP, PMHNP-BC.",
    source: "src/pages/Home.jsx",
  },
  "/services/": {
    title: "Services",
    description:
      "Telehealth psychiatry and medication management for adults and teens — delivered over secure video.",
    source: "src/pages/Services.jsx",
  },
  "/team/": {
    title: "Meet Dr. Emmanuel Ofori-Danso, DNP",
    description:
      "Board-certified psychiatric-mental health nurse practitioner with a Doctor of Nursing Practice from Rush University, where he teaches weekly.",
    source: "src/pages/Team.jsx",
  },
  "/resources/": {
    title: "Free Mental Health Self-Care Tools",
    description:
      "Private, free self-care tools: WHO-5 wellbeing check-in, mood tracking, thought reframing, box breathing, grounding, sleep check-in, safety planning, and crisis resources.",
    source: "src/pages/Resources.jsx",
  },
  "/how-booking-works/": {
    title: "How Booking Works",
    description:
      "Booking with Emmanus Wellness takes about 30 seconds: pick a time (next-day appointments often available, no account needed to look), confirm a few details, and meet Dr. Ofori-Danso on secure video.",
    source: "src/pages/HowBookingWorks.jsx",
  },
  "/contact/": {
    title: "Contact",
    description:
      "Questions about services, insurance, or getting started? Reach the Emmanus Wellness care team by phone or email.",
    source: "src/pages/Contact.jsx",
  },
  "/privacy/": {
    title: "Privacy Policy",
    description:
      "How Emmanus Wellness handles your information: no tracking on this site, self-care tools run in your browser, and clinical data is protected under HIPAA.",
    source: "src/pages/Privacy.jsx",
  },
  "/terms/": {
    title: "Terms of Use",
    description:
      "Terms of use for the Emmanus Wellness website: informational content, not medical advice, and not for emergencies.",
    source: "src/pages/Terms.jsx",
  },
};

// Trailing-slash form: GitHub Pages serves each route as a directory, so
// /services 301s to /services/. Matches sitemap.xml.
export function normalisePath(pathname) {
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function fullTitle(title) {
  return title ? `${title} | ${SITE}` : DEFAULT_TITLE;
}
