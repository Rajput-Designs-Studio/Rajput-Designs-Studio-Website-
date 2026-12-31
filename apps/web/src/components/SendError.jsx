import React from 'react';
import { EMAIL } from '@/data/site.js';
import { mailtoLink } from '@/lib/sendEmail.js';

// Shown when a form could not be sent. The link opens the visitor's email program with their text filled in.
const SendError = ({ subject, body }) => (
  <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
    Your message was not sent. Please try again, or{' '}
    <a href={mailtoLink(subject, body)} className="font-semibold underline">
      send it from your own email
    </a>{' '}
    to {EMAIL}.
  </p>
);

export default SendError;
