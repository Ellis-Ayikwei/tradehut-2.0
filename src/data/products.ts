/**
 * Single source of truth for everything we showcase: our own products and
 * client work. The home page section and /projects both read from here, so
 * adding or editing an entry only happens in one place.
 *
 * Keep entries factual: no user counts, ratings or uptime figures unless we
 * can back them with real numbers.
 */

export const TRADEHUT_STORE_URL = 'https://thetradehut.com';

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
    /** Only list a stack we know. */
    stack?: string[];
    url: string;
    /** Real screenshot of the product. Leave unset rather than use a mockup. */
    image?: { src: string; alt: string; width: number; height: number };
}

export const products: Product[] = [
    {
        slug: 'scrubimail',
        name: 'ScrubiMail',
        kind: 'own',
        category: 'Email verification and sending',
        tagline: 'Verify every address, then send to it.',
        summary:
            'ScrubiMail checks each address in real time, then sends from your own domain by API or SMTP. One key covers both, so hard bounces never reach your sender reputation.',
        capabilities: [
            'Real-time verification: syntax, MX, mailbox, disposable, role and catch-all checks',
            'Sending from your own domain by API or SMTP relay',
            'One API key for verification and sending',
            'Free plan with 100 validation credits a month, no card needed',
        ],
        stack: ['React', 'Node.js', 'PostgreSQL'],
        url: 'https://scrubimail.com',
        image: {
            src: '/assets/images/projects/scrubimail.webp',
            alt: 'ScrubiMail homepage with a live validation result showing syntax, MX and mailbox checks',
            width: 1600,
            height: 1000,
        },
    },
    {
        slug: 'tradehut-store',
        name: 'TradeHut Store',
        kind: 'own',
        category: 'Online marketplace',
        tagline: 'One-stop shop, delivered in Ghana.',
        summary:
            'Our own marketplace for electronics, computing, home appliances, clothing, tools and more, with prices in cedis and delivery in Ghana. Sellers can list their products on TradeHut too.',
        capabilities: [
            "Today's deals and new arrivals across every category",
            'Bid Central: bid on items and win them at your price',
            'Request for quote: tell suppliers what you need',
            'Buyer protection, and selling on TradeHut for businesses',
        ],
        url: TRADEHUT_STORE_URL,
        image: {
            src: '/assets/images/projects/tradehut-store.webp',
            alt: "TradeHut Store homepage with today's deals and shopping categories",
            width: 1600,
            height: 1000,
        },
    },
    {
        slug: 'morevans',
        name: 'MoreVans',
        kind: 'client',
        category: 'Web platform',
        tagline: 'Fixed-price removals across Manchester and the UK.',
        summary: 'Booking platform for MoreVans: instant fixed-price quotes from vetted local movers.',
        stack: ['React', 'Django', 'PostgreSQL'],
        url: 'https://morevans.com',
        image: {
            src: '/assets/images/projects/morevans.webp',
            alt: 'MoreVans homepage with a postcode form for an instant fixed-price removal quote',
            width: 1600,
            height: 1000,
        },
    },
    {
        slug: 'mybasi',
        name: 'MyBasi',
        kind: 'client',
        category: 'Mobile app',
        tagline: 'Ride-hailing platform.',
        summary: 'Ride-hailing platform built for MyBasi.',
        stack: ['Flutter', 'Firebase'],
        url: 'https://mybasi.com',
    },
    {
        slug: 'mira-drinks',
        name: 'Mira Drinks UK',
        kind: 'client',
        category: 'Shopify store',
        tagline: 'Shopify store for a hibiscus drinks brand.',
        summary: 'Shopify e-commerce store for Mira Drinks UK.',
        stack: ['Shopify', 'Liquid', 'JavaScript'],
        url: 'https://miradrinks.com',
        image: {
            src: '/assets/images/projects/mira-drinks.webp',
            alt: 'Mira Drinks homepage featuring a can of Sobo-la Punch hibiscus drink',
            width: 1600,
            height: 1000,
        },
    },
];

export const ownProducts = products.filter((p) => p.kind === 'own');
export const clientWork = products.filter((p) => p.kind === 'client');

export const displayHost = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
