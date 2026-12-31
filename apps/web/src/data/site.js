// Name, address and contact details. Used on the pages, in the information for Google and in llms.txt.

export const SITE_URL = 'https://www.rajputdesignsstudio.com';
export const SITE_NAME = 'Rajput Designs Studio';
export const EMAIL = 'rajputdesigns.studio@gmail.com';
export const PHONE = '+923365843243';

export const socialLinks = {
  WhatsApp: 'https://wa.me/923365843243',
  Behance: 'https://www.behance.net/RajputDesigns',
  LinkedIn: 'https://www.linkedin.com/in/rajputdesigns/',
  Instagram: 'https://instagram.com/RajputDesignsStudio',
  Facebook: 'https://facebook.com/RajputDesignsStudio',
  X: 'https://www.x.com/rajputdesign',
  TikTok: 'https://www.tiktok.com/@rajputdesignsstudio',
};

// Turns "/pricing" into "https://www.rajputdesignsstudio.com/pricing". Full addresses stay as they are.
export const fullUrl = (path) => new URL(path, SITE_URL).href;
