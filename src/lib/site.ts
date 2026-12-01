import siteFile from '../../data/site.json';

// Site settings from data/site.json.
const site = siteFile as { name: string; base_url: string; formspree_endpoint: string; contact_email: string };

export const SITE_NAME = site.name;
export const CONTACT_EMAIL = site.contact_email;

/** The Formspree endpoint only counts as set up when it is a real https://formspree.io/f/... URL. */
export const FORMSPREE_ENDPOINT = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(site.formspree_endpoint)
  ? site.formspree_endpoint
  : null;

/** mailto link for "Report a change" on a run page, with the run name and page URL filled in. */
export function reportChangeHref(runName: string, pageUrl: string): string {
  const subject = `Report a change: ${runName}`;
  const body = `Page: ${pageUrl}\n\nWhat has changed (hours, fees, rules, closure or something else):\n\nWhere you saw it (a sign at the run, the town website, or a visit):\n`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
