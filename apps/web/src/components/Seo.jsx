import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_NAME, fullUrl } from '@/data/site.js';

// Everything Google and social networks read about one page: title, description, official address,
// link-preview picture and structured data. A page with noIndex stays out of Google.
const Seo = ({ title, description, path, image = '/images/share.jpg', noIndex = false, data }) => (
  <Helmet>
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
    <meta name="robots" content={noIndex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'} />
    {!noIndex && <link rel="canonical" href={fullUrl(path)} />}
    {!noIndex && <meta property="og:url" content={fullUrl(path)} />}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={SITE_NAME} />
    <meta property="og:title" content={title} />
    {description && <meta property="og:description" content={description} />}
    <meta property="og:image" content={fullUrl(image)} />
    <meta name="twitter:card" content="summary_large_image" />
    {data && <script type="application/ld+json">{JSON.stringify(data).replace(/</g, '\\u003c')}</script>}
  </Helmet>
);

export default Seo;
