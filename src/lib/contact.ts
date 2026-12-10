import { socialLinks } from './social';

const hrefFor = (name: string): string =>
	socialLinks.find((link) => link.name === name)?.href ?? '';

/* Direct lines, read off the social list so an address only lives there. */
export const mailto = hrefFor('Email');
export const email = mailto.replace('mailto:', '');
export const whatsapp = hrefFor('WhatsApp');
export const github = hrefFor('GitHub');
export const linkedin = hrefFor('LinkedIn');
