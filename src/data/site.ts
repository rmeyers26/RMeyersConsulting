/**
 * Site-wide contact details, kept in ONE place.
 *
 * Why a separate file? The same email shows up in several components
 * (contact page sidebar, form error message). Putting it here means you
 * change it once and every page updates.
 *
 * Leave a value as an empty string ('') to hide it everywhere.
 * Example: contactEmail: 'richard@rmeyersconsulting.com'
 */
export const site = {
  ownerName: 'Richard Meyers',
  contactEmail: '',
  responseTime: 'within 24 hours',
  // One call-to-action label used everywhere, so every button promises the same thing.
  ctaLabel: 'Start a Conversation',
}
