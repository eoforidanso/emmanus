// Cloudflare Web Analytics: cookieless, stores no IP addresses, no
// cross-site tracking, so no consent banner is needed.
//
// Paste the site token from Cloudflare (dashboard → Analytics & Logs →
// Web Analytics → emmanuswellness.com → "Manage site" → the JS snippet's
// "token" value). It is public by design: it only says which site a page
// view belongs to, so it is safe to commit.
//
// Never add advertising or session-recording tools (Meta pixel, Google Ads,
// Hotjar and the like) next to this. On a mental-health site they can
// disclose health information, which HIPAA does not allow.
const CF_BEACON_TOKEN = "";

export function startAnalytics() {
  if (!CF_BEACON_TOKEN) return;
  // Count only the live site, never local development or previews
  const host = window.location.hostname;
  if (host !== "emmanuswellness.com" && host !== "www.emmanuswellness.com") return;

  const script = document.createElement("script");
  script.defer = true;
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  // spa: true counts page changes in this single-page app, not just the first load
  script.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_BEACON_TOKEN, spa: true }));
  document.head.appendChild(script);
}
