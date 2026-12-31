import emailjs from '@emailjs/browser';
import { EMAIL } from '@/data/site.js';

// Sends a message to the studio's inbox through EmailJS. Rejects when it could not be sent.
export const sendEmail = (params) =>
  emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    { to_email: EMAIL, ...params },
    { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
  );

// Link that opens the visitor's own email program with the text already filled in.
export const mailtoLink = (subject, body) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
