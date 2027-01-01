// The text of llms.txt: a short summary of the website for AI assistants (llmstxt.org).

import { includedIn, packages } from '../src/data/packages.js';
import { projects } from '../src/data/projects.js';
import { EMAIL, PHONE, SITE_NAME, fullUrl } from '../src/data/site.js';

const link = (name, address, text) => `- [${name}](${fullUrl(address)}): ${text}`;

export const llmsText = () => `# ${SITE_NAME}

> Graphic design studio of Muhammad Ismail in Jhelum and Islamabad, Pakistan. Logo design, brand identity, social media graphics, menus, posters, banners and website UI design for clients worldwide.

## Pages

${link('Home', '/', 'services, client reviews, questions and answers, contact form')}
${link('Projects', '/portfolio-gallery', 'design work with pictures')}
${link('Pricing', '/pricing', 'all packages with prices, delivery times and revisions')}
${link('Restaurant Menu Design', '/restaurant-menu-design', 'menus in Urdu and English with pictures, price and questions')}
${link('Privacy Policy', '/privacy-policy', 'which data this website collects')}

## Packages

Prices are in US dollars and per project.

${packages.map((pkg) => `- ${pkg.name}, $${pkg.price}: ${includedIn(pkg).join(', ')}`).join('\n')}

## Projects

${projects.map((project) => link(project.name, `/project/${project.id}`, project.category)).join('\n')}

## Contact

- Email: ${EMAIL}
- WhatsApp: ${PHONE}
`;
