import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import FaqList from '@/components/FaqList.jsx';
import Lightbox from '@/components/Lightbox.jsx';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import SiteImage from '@/components/SiteImage.jsx';
import { Stars } from '@/components/home/ReviewCarousel.jsx';
import { menuFaqs } from '@/data/faqs.js';
import { getPackage, includedIn, priceOf, rupeesOf } from '@/data/packages.js';
import { reviews } from '@/data/reviews.js';
import { socialLinks } from '@/data/site.js';
import { breadcrumbs, faqData, serviceData } from '@/lib/structuredData.js';

// The page about menu design in Urdu and English. Prices, days and revisions come from packages.js, in both languages.

const path = '/restaurant-menu-design';
const menu = getPackage('menu-design');
const price = priceOf('menu-design');
const rupees = rupeesOf('menu-design');
const description = `Print-ready restaurant and fast food menus in Urdu, English or both. ${price} (about ${rupees}) for up to 2 pages, ${menu.revisions} revisions, delivered in ${menu.delivery}.`;

const customers = [
  {
    name: "Dani's Fast Food, Kala Gujran",
    text: 'In English: pizza, burgers, shawarma and combo deals, with a QR code that leads to the shop on the map.',
    menus: [
      { src: '/images/projects/danis-fast-food-menu-1.webp', alt: "Menu in English for Dani's Fast Food, first side: pizza, combo deals and a QR code" },
      { src: '/images/projects/danis-fast-food-menu-2.webp', alt: "Menu in English for Dani's Fast Food, second side: burgers, parathas, shawarma, side orders and pizza" },
    ],
  },
  {
    name: 'Nawabi Foods, family restaurant',
    text: 'In Urdu: karahi, handi, barbecue, sajji and platters, with the prices for half and full portions side by side.',
    menus: [
      { src: '/images/projects/multi-page-menu-1.webp', alt: 'Menu in Urdu for Nawabi Foods, first page: karahi, grilled fish, platters and side orders' },
      { src: '/images/projects/multi-page-menu-2.webp', alt: 'Menu in Urdu for Nawabi Foods, second page: handi, sajji and barbecue' },
    ],
  },
];
const urduMenu = customers[1].menus[0]; // at the top of the page
const pictures = customers.flatMap(({ menus }) => menus.map(({ src }) => src));

// The Urdu words for every line of the package. If a line changes in packages.js, its Urdu words belong here too;
// until then the line is shown in English only.
const inUrdu = {
  'Up to 2 Pages / Sides': 'دو صفحات تک',
  '2 Design Concepts': 'دو ڈیزائن، ایک آپ چنیں',
  'Print-Ready PDF + Source File': 'پرنٹ کے لیے تیار فائل اور سورس فائل',
  [`${menu.revisions} Revisions`]: `${menu.revisions} بار تبدیلی`,
  [`Delivered in ${menu.delivery}`]: `${menu.delivery.match(/\d+/g).join(' سے ')} دن میں تیار`,
};
const offer = [
  ['Menu in Urdu, English or both', 'مینو اردو میں، انگریزی میں یا دونوں میں'],
  ...includedIn(menu).map((line) => [line, inUrdu[line]]),
  ['Printing is not included', 'پرنٹنگ شامل نہیں'],
];

const review = reviews.find(({ author }) => author === 'Fatima Afzaal');

const steps = [
  { title: 'Order', text: "Tell us your restaurant's name and how many dishes you have." },
  { title: 'Pay and send your dishes', text: 'We send you the payment link by email, and you pay before we start. Then you send us your dishes and prices.' },
  { title: 'Choose your design', text: `You see 2 designs and choose one. We change it up to ${menu.revisions} times. Then you get the files for the print shop.` },
];

const whatsApp = (message) => `${socialLinks.WhatsApp}?text=${encodeURIComponent(message)}`;
const askInEnglish = whatsApp('Assalam-o-Alaikum! I would like a menu for my restaurant.');
const askInUrdu = whatsApp('السلام علیکم! مجھے اپنے ریسٹورنٹ کے لیے مینو بنوانا ہے۔');

const heading = 'font-black uppercase tracking-tight leading-[1.1] text-2xl sm:text-4xl text-balance';
const button = 'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 font-bold transition-colors duration-300 text-center';
const whiteButton = `${button} uppercase tracking-wider bg-white text-[#042C53] border-white hover:bg-[#85B7EB] hover:border-[#85B7EB]`;
const outlineButton = `${button} text-white border-white/80 hover:bg-white hover:text-[#042C53]`;

const OrderButton = () => <Link to={`/order/${menu.slug}`} className={whiteButton}>Order your menu</Link>;

// The Urdu letters are a file of about 100 KB, so the browser gets it only when the visitor comes near them.
const useNearby = () => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '500px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, near];
};

const Urdu = ({ as: Tag = 'span', className = '', ...rest }) => <Tag lang="ur" dir="rtl" className={`font-medium leading-[2] ${className}`} {...rest} />;

// The offer, set like a menu card in two languages: every line in English on the left and in Urdu on the right
const Offer = () => {
  const [ref, near] = useNearby();

  return (
    <section ref={ref} className={`max-w-4xl mx-auto rounded-3xl bg-[#042C53] text-white px-5 sm:px-12 py-8 sm:py-12 ${near ? 'urdu-letters' : ''}`}>
      <div className="flex items-center justify-between gap-3 mb-4 whitespace-nowrap">
        <h2 className={heading}>What you get</h2>
        <Urdu as="p" className="text-xl sm:text-4xl">آپ کو کیا ملتا ہے</Urdu>
      </div>

      <ul>
        {offer.map(([english, urdu]) => (
          <li key={english} className="flex items-center gap-4 border-t border-white/15 py-1.5 sm:text-lg">
            <span className="py-2 text-balance">{english}</span>
            {urdu && <Urdu className="ml-auto text-lg sm:text-xl text-balance">{urdu}</Urdu>}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-6 border-t border-white/15 pt-5 pb-6">
        <p>
          <strong className="block text-4xl sm:text-5xl font-black leading-tight">{price}</strong>
          about {rupees}
        </p>
        <Urdu as="p" className="text-lg sm:text-xl">
          <strong className="block text-3xl sm:text-4xl font-medium leading-[1.8]">{menu.price} ڈالر</strong>
          تقریباً {menu.rupees.toLocaleString('en')} روپے
        </Urdu>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
        <OrderButton />
        <a href={askInUrdu} target="_blank" rel="noopener noreferrer" className={`${outlineButton} !py-1`}>
          <MessageCircle className="w-5 h-5 order-last" aria-hidden="true" />
          <Urdu className="text-lg">واٹس ایپ پر پوچھیں</Urdu>
        </a>
      </div>
    </section>
  );
};

function MenuDesignPage() {
  const [enlarged, setEnlarged] = useState(null);

  const menuPicture = ({ src, alt }, image) => (
    <button
      key={src}
      type="button"
      onClick={() => setEnlarged(pictures.indexOf(src))}
      aria-label={`Enlarge: ${alt}`}
      className="block w-full overflow-hidden rounded-xl sm:rounded-2xl cursor-zoom-in"
    >
      <SiteImage src={src} alt={alt} {...image} className="w-full h-auto scale-[1.01]" />
    </button>
  );

  return (
    <>
      <Seo
        path={path}
        title="Restaurant Menu Design in Urdu & English | Rajput Designs Studio"
        description={description}
        image="/images/share/menu-design.jpg"
        data={[
          serviceData({ name: 'Restaurant Menu Design in Urdu and English', description, path, images: pictures, pkg: menu }),
          faqData(menuFaqs),
          breadcrumbs(['Restaurant Menu Design', path]),
        ]}
      />

      <div className="min-h-screen bg-[#E6F1FB] text-[#042C53]">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#B5D4F4]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-[#042C53] hover:text-[#185FA5] transition-colors group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Home</span>
            </Link>
            <Logo className="h-[45px] w-auto" />
          </div>
        </header>

        <main>
          <div className="bg-[#042C53] text-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-6 sm:py-12 lg:py-16 grid gap-x-12 gap-y-5 lg:grid-cols-[5fr_7fr] lg:grid-rows-[1fr_auto_auto_1fr]">
              <div className="lg:row-start-2">
                <h1 className="font-black uppercase leading-[1.05] text-balance" style={{ fontSize: 'clamp(1.7rem, 4vw, 3.4rem)', letterSpacing: '-0.02em' }}>
                  <span>Restaurant menu design </span>
                  <span className="text-[#378ADD]">in Urdu and English</span>
                </h1>
                <img
                  lang="ur"
                  src="/images/menu-design-urdu.svg"
                  alt="ریسٹورنٹ مینو ڈیزائن، اردو اور انگریزی میں"
                  width="3188"
                  height="444"
                  className="w-full max-w-[460px] h-auto mt-3 sm:mt-5"
                />
              </div>

              <div className="lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-center">
                {menuPicture(urduMenu, { sizes: '(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 92vw', fetchpriority: 'high' })}
              </div>

              <div className="lg:row-start-3">
                <p className="font-light leading-relaxed sm:text-lg text-white/90">
                  Clear, print-ready menus for restaurants, cafés and fast food shops, in Urdu, in English or with both languages.
                </p>
                <p className="flex flex-wrap items-baseline gap-x-3 mt-3 sm:mt-5">
                  <strong className="text-3xl sm:text-4xl font-black">{price}</strong>
                  about {rupees}, for up to 2 pages
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-4 sm:mt-6">
                  <OrderButton />
                  <a href={askInEnglish} target="_blank" rel="noopener noreferrer" className={`${outlineButton} uppercase tracking-wider`}>
                    <MessageCircle className="w-5 h-5" aria-hidden="true" /> Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 pt-14 sm:pt-24">
            <h2 className={heading}>Menus we have designed</h2>
            <p className="text-[#185FA5] mt-3">Tap a menu to see it large. Tap again to zoom in on the dishes.</p>
            {customers.map(({ name, text, menus }) => (
              <div key={name} className="mt-8 sm:mt-12">
                <h3 className="text-xl sm:text-2xl font-semibold">{name}</h3>
                <p className="text-[#185FA5] leading-relaxed mt-1 mb-4 max-w-3xl">{text}</p>
                <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                  {menus.map((item) => menuPicture(item, { sizes: '(min-width: 1280px) 590px, (min-width: 768px) 45vw, 92vw', loading: 'lazy' }))}
                </div>
              </div>
            ))}
          </section>

          <div className="px-3 sm:px-8 md:px-10 pt-14 sm:pt-24">
            <Offer />
          </div>

          {review && (
            <figure className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 text-center">
              <blockquote className="text-lg sm:text-2xl leading-relaxed text-balance">“{review.text}”</blockquote>
              <figcaption className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-4 text-[#185FA5]">
                <Stars rating={review.rating} size={20} /> {review.author}, Google review
              </figcaption>
            </figure>
          )}

          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 pt-14 sm:pt-24">
            <h2 className={heading}>How it works</h2>
            <ol className="grid gap-8 md:grid-cols-3 md:gap-12 mt-8">
              {steps.map(({ title, text }, index) => (
                <li key={title}>
                  <span className="block text-5xl font-black leading-none text-[#378ADD]" aria-hidden="true">{index + 1}</span>
                  <h3 className="text-xl font-semibold mt-3">{title}</h3>
                  <p className="text-[#185FA5] leading-relaxed mt-1">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-14 sm:py-24 grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-12">
            <div>
              <h2 className={heading}>Questions about menus</h2>
              <p className="text-[#185FA5] leading-relaxed mt-3">
                Something else?{' '}
                <a href={askInEnglish} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold underline underline-offset-4 hover:text-[#042C53]">
                  Ask us on WhatsApp
                </a>
              </p>
            </div>
            <FaqList faqs={menuFaqs} group="menu-faq" />
          </section>

          <div className="bg-[#185FA5] text-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-12 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <h2 className={heading}>Ready for your new menu?</h2>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <OrderButton />
                <Link to="/pricing" className="inline-block py-1 underline underline-offset-4 hover:no-underline">See all packages</Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      {enlarged !== null && (
        <Lightbox images={pictures} index={enlarged} name="Restaurant menu" onChange={setEnlarged} onClose={() => setEnlarged(null)} />
      )}
    </>
  );
}

export default MenuDesignPage;
