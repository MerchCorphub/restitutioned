// Everything the owner must confirm before launch lives in this file.
const config = {
  origin: 'https://restitutioned.com',

  // false: search engines are asked not to index the site.
  // Set to true only when the site is approved to go public.
  launched: false,

  // The public address of the Supabase contact function, such as
  // https://<project>.supabase.co/functions/v1/contact. This is not a secret.
  contactEndpoint: '',

  // Each empty entry shows as a marked placeholder in the privacy policy.
  // The contact form stays in preview mode until all of them are filled in.
  privacy: {
    effectiveDate: '', // e.g. 'January 15, 2027'
    contactName: '', // person or role, e.g. 'Privacy Coordinator'
    contactEmail: '', // a monitored inbox
    mailingAddress: '', // postal address for Merch Corporation
    hostingCompany: 'GitHub', // the company that serves the website
  },
};
export default config;

export const isLive = (c) => Boolean(c.contactEndpoint) && Object.values(c.privacy).every((v) => v.trim());
