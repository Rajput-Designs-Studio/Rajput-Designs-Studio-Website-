// Google reviews, word for word. Shown on the homepage and in the information for Google.
//   title    short headline, only used in the information for Google
//   excerpt  sentences taken from the text, for the two reviews shown above the slider

export const reviews = [
  {
    author: 'Saddar Engineering Works',
    authorType: 'Organization',
    role: 'CEO & Founder',
    rating: 5,
    initials: 'SE',
    color: '#E6F1FB',
    textColor: '#0C447C',
    photo: '/images/projects/saddar-engineering-works-logo-160.webp',
    title: 'Complete brand identity — professional and exceptional',
    text: 'I came to Rajput Designs Studio needing a complete brand identity for my company, Saddar Engineering Works. That meant a logo, website, business card, letterhead, and stamp. Everything done from scratch. They delivered on all of it, and I am genuinely happy with the results. The logo feels professional and fits the engineering industry well. The website looks clean and represents the business properly. The business card, letterhead, and stamp all follow the same visual direction, which is exactly what you want when you are building a brand. What stood out to me was that they understood the brief. I did not have to keep going back and forth endlessly. The work came back looking like a real business, not a template someone threw together in an hour. If you are a business owner in Pakistan looking for someone to handle your branding professionally, I would recommend Rajput Designs Studio without hesitation. They took my company from no identity to a complete brand, and the quality shows.',
    excerpt: 'I came to Rajput Designs Studio needing a complete brand identity for my company, Saddar Engineering Works. […] They delivered on all of it, and I am genuinely happy with the results. The logo feels professional and fits the engineering industry well. […] They took my company from no identity to a complete brand, and the quality shows.',
  },
  {
    author: 'Eman Arshad',
    authorType: 'Person',
    role: 'Google Reviewer',
    rating: 5,
    initials: 'EA',
    color: '#EAF3DE',
    textColor: '#27500A',
    title: 'Highly professional with lightning fast delivery',
    text: 'Working with Rajput Designs Studio has been an absolute pleasure! His work is highly professional and reflects pure perfection in every detail. What impressed me the most was his lightning fast delivery and incredible responsiveness. He communicates exceptionally well, is extremely polite, and is always open to feedback and adjustments without any hesitation. I highly recommend him to anyone looking for top tier results!',
    excerpt: 'Working with Rajput Designs Studio has been an absolute pleasure! His work is highly professional and reflects pure perfection in every detail. What impressed me the most was his lightning fast delivery and incredible responsiveness. […] I highly recommend him to anyone looking for top tier results!',
  },
  {
    author: 'Hafiz Muhammad',
    authorType: 'Person',
    role: 'Google Reviewer',
    rating: 5,
    initials: 'HM',
    color: '#FAECE7',
    textColor: '#712B13',
    title: 'Outstanding professional design studio in Pakistan',
    text: 'I recently got my work done by Rajput Designs Studio and I must say the experience was outstanding. The team is highly professional, creative, and dedicated. They understood my requirements perfectly and delivered exceptional results on time. The quality of their work truly exceeded my expectations. Communication was smooth throughout the process and the pricing was very reasonable. If you are looking for a reliable and talented design studio, Rajput Design Studio is the place to go. Highly recommended!',
  },
  {
    author: 'Fatima Afzaal',
    authorType: 'Person',
    role: 'Google Reviewer',
    rating: 5,
    initials: 'FA',
    color: '#FAEEDA',
    textColor: '#633806',
    title: 'Amazing creativity and clean professional design work',
    text: 'They are amazing! Great creativity and clean design work. Excellent sense of color and layout. You deliver quality work on time. Very professional and easy to work with.',
  },
  {
    author: 'Aman Arshad',
    authorType: 'Person',
    role: 'Google Reviewer',
    rating: 5,
    initials: 'AM',
    color: '#FAEEDA',
    textColor: '#633806',
    title: 'Best design studio in Pakistan',
    text: 'I really liked my experience here. The staff was friendly, professional, and very helpful. The service was excellent, and everything was handled smoothly. The quality exceeded my expectations, and I would definitely recommend this place to others. Looking forward to visiting again! Rajputs Designs Studio is the best design studio in Pakistan.',
  },
];

export const averageRating = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
