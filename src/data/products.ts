/**
 * Single source of truth for everything we showcase: our own products and
 * client work. The home page section and /projects both read from here, so
 * adding or editing an entry only happens in one place.
 *
 * Keep entries factual: no user counts, ratings or uptime figures unless we
 * can back them with real numbers.
 */

// TODO: point this at the live storefront URL once confirmed.
export const TRADEHUT_STORE_URL = 'https://tradehut.com';

export type ProductKind = 'own' | 'client';

export interface Product {
    slug: string;
    name: string;
    kind: ProductKind;
    /** What it is, in a few words. */
    category: string;
    /** One-line promise, used as the headline on feature rows. */
    tagline: string;
    summary: string;
    /** Concrete capabilities, shown as a short list. */
    capabilities?: string[];
    stack: string[];
    url: string;
    /** Real screenshot of the product. Leave unset rather than use a mockup. */
    image?: { src: string; alt: string; width: number; height: number };
}

export const products: Product[] = [
    {
        slug: 'scrubimail',
        name: 'ScrubiMail',
        kind: 'own',
        category: 'Email verification API',
        tagline: 'Clean email lists before you hit send.',
        summary:
            'ScrubiMail checks addresses in real time, so bounces, disposable inboxes and dead domains never reach your sender reputation. Use it from the dashboard or call it from your own signup flow.',
        capabilities: [
            'Real-time address verification',
            'Domain and mail-server checks',
            'Spam-trap and disposable inbox detection',
            'REST API for signup forms and CRMs',
        ],
        stack: ['React', 'Node.js', 'PostgreSQL'],
        url: 'https://scrubimail.com',
        image: {
            src: '/assets/images/hero/Macbook-Air-192.168.100.12.png',
            alt: 'ScrubiMail dashboard showing a single email validation result with syntax, DNS and SMTP checks',
            width: 1387,
            height: 797,
        },
    },
    {
        slug: 'tradehut-store',
        name: 'TradeHut Store',
        kind: 'own',
        category: 'E-commerce and repairs',
        tagline: 'Buy devices and track repairs in one place.',
        summary:
            'Our own storefront for phones, laptops, tablets and accessories, with repair booking and live job tracking built in. Orders, stock and repair jobs run from one admin.',
        capabilities: [
            'Catalogue for phones, laptops, tablets and accessories',
            'Online ordering with order management',
            'Repair booking and status tracking',
            'Admin for products, orders, repairs and users',
        ],
        stack: ['React', 'Express', 'MongoDB'],
        url: TRADEHUT_STORE_URL,
    },
    {
        slug: 'morevans',
        name: 'MoreVans',
        kind: 'client',
        category: 'Web platform',
        tagline: 'Booking platform for a removals and logistics company.',
        summary: 'Customer-facing booking and operations platform for a removals and logistics company.',
        stack: ['React', 'Django', 'PostgreSQL'],
        url: 'https://morevans.com',
    },
    {
        slug: 'mybasi',
        name: 'MyBasi',
        kind: 'client',
        category: 'Mobile app',
        tagline: 'Ride-hailing app for riders and drivers.',
        summary: 'Cross-platform ride-hailing app built for MyBasi.',
        stack: ['Flutter', 'Firebase'],
        url: 'https://mybasi.com',
    },
    {
        slug: 'mira-drinks',
        name: 'Mira Drinks UK',
        kind: 'client',
        category: 'Shopify store',
        tagline: 'Online store for a UK drinks brand.',
        summary: 'Custom Shopify theme and storefront for Mira Drinks UK.',
        stack: ['Shopify', 'Liquid', 'JavaScript'],
        url: 'https://miradrinks.com',
    },
];

export const ownProducts = products.filter((p) => p.kind === 'own');
export const clientWork = products.filter((p) => p.kind === 'client');

export const displayHost = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
