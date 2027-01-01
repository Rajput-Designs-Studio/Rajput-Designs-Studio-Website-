import React from 'react';
import pictureSizes from '@/data/pictureSizes.js';

const SMALLER_WIDTHS = [160, 480, 800, 1280];

// Shows a picture and lets the browser download the smallest version that still looks sharp.
// sizes says how wide the picture's box is on the page. If the box has a fixed height, give that too (maxHeight, in
// pixels): a square or tall picture does not fill the box, so a smaller version is enough.
// Pictures from other websites work too, in one size.
const SiteImage = ({ src, alt, sizes = '100vw', maxHeight, ...rest }) => {
  const [width, height] = pictureSizes[src] || [];
  if (!width) return <img {...rest} alt={alt} src={src} />;

  const smaller = SMALLER_WIDTHS.filter((w) => w < width).map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`);
  const maxWidth = `${Math.ceil((maxHeight * width) / height)}px`;
  const drawnSizes = maxHeight ? sizes.split(',').map((size) => size.replace(/\S+$/, (length) => `min(${length}, ${maxWidth})`)).join(',') : sizes;

  return <img {...rest} alt={alt} width={width} height={height} sizes={drawnSizes} srcSet={[...smaller, `${src} ${width}w`].join(', ')} src={src} />;
};

export default SiteImage;
