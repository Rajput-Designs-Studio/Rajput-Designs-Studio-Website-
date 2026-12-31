import React, { useState } from 'react';
import FadeIn from '@/components/FadeIn.jsx';
import FormField from '@/components/FormField.jsx';
import SendError from '@/components/SendError.jsx';
import SubmitButton from '@/components/SubmitButton.jsx';
import { sendEmail } from '@/lib/sendEmail.js';
import SocialLinks from './SocialLinks.jsx';

const ContactForm = () => {
  const [status, setStatus] = useState('writing'); // writing, sending, sent
  const [unsent, setUnsent] = useState(null); // message that could not be sent

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(e.currentTarget));

    setUnsent(null);
    setStatus('sending');
    try {
      // Uses the same email layout as an order, so every field of that layout gets a value
      await sendEmail({
        from_name: name,
        from_email: email,
        package_name: 'Message from the contact form',
        package_price: '-',
        business_name: '-',
        whatsapp: '-',
        details: message,
        notes: '-',
      });
      setStatus('sent');
    } catch {
      setUnsent({ subject: `Project Inquiry from ${name}`, body: `${message}\n\nFrom: ${name}, ${email}` });
      setStatus('writing');
    }
  };

  if (status === 'sent') {
    return (
      <p role="status" className="rounded-xl border border-[#B5D4F4] bg-white px-6 py-8 text-center text-[#042C53] text-lg">
        <strong className="block mb-1">Thank you! Your message has been sent.</strong>
        You&apos;ll get a reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <FormField label="Your Name" name="name" required autoComplete="name" />
      <FormField label="Your Email" name="email" type="email" required autoComplete="email" />
      <FormField label="Tell me about your project" name="message" type="textarea" rows={4} required />
      {unsent && <SendError {...unsent} />}
      <SubmitButton sending={status === 'sending'} sendingText="Sending...">Send Message</SubmitButton>
    </form>
  );
};

const ContactSection = () => (
  <section id="contact" className="bg-white py-16 sm:py-24 px-4 sm:px-8 md:px-10 border-t border-[#B5D4F4] relative z-20">
    <div className="max-w-4xl mx-auto">
      <FadeIn y={30}>
        <div className="bg-[#F5F9FF] border border-[#B5D4F4] p-6 sm:p-10 md:p-14 rounded-[30px] sm:rounded-[40px] flex flex-col gap-10">
          <div className="text-center">
            <h2 className="font-black uppercase text-3xl sm:text-5xl md:text-6xl tracking-tight mb-3">
              <span style={{ color: '#042C53' }}>Let&apos;s </span>
              <span style={{ color: '#378ADD' }}>Connect</span>
            </h2>
            <p className="text-[#185FA5] font-light text-base sm:text-lg max-w-xl mx-auto">
              Ready to elevate your brand&apos;s visual identity? Reach out today to discuss your next big project.
            </p>
          </div>
          <ContactForm />
          <div className="w-full h-px bg-[#B5D4F4]" />
          <SocialLinks />
        </div>
      </FadeIn>
    </div>
  </section>
);

export default ContactSection;
