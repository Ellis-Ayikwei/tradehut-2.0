/**
 * Content for the four service pages. Pages render this through
 * components/Services/ServicePage, so copy, pricing and FAQs live here.
 *
 * Rules: prices, turnaround and warranty come from the business. Do not add
 * stats (jobs done, success rates, response times) unless they are measured.
 */

export type RequestKind = 'repair' | 'project' | 'business';

export interface Offering {
    title: string;
    description: string;
    items: string[];
    /** Short extra detail, e.g. availability or typical stack. */
    detail?: string;
}

export interface Step {
    title: string;
    description: string;
}

export interface Package {
    name: string;
    price: string;
    summary: string;
    features: string[];
    recommended?: boolean;
}

export interface Faq {
    question: string;
    answer: string;
}

export interface ServiceConfig {
    slug: string;
    path: string;
    name: string;
    /** One line for menus and link lists. */
    short: string;
    metaTitle: string;
    metaDescription: string;
    headline: string;
    intro: string;
    request: RequestKind;
    primaryCta: string;
    /** Plain facts shown under the hero. */
    facts: { label: string; value: string }[];
    offerings: Offering[];
    process: Step[];
    pricing: {
        from?: string;
        unit?: string;
        note: string;
        factors?: string[];
        packages?: Package[];
    };
    faqs: Faq[];
}

export const CONTACT_PHONE = '+233 24 813 8722';
export const CONTACT_PHONE_HREF = 'tel:+233248138722';

const softwareDevelopment: ServiceConfig = {
    slug: 'software-development',
    path: '/services/software-development',
    name: 'Software development',
    short: 'Web, mobile and desktop apps, APIs and e-commerce',
    metaTitle: 'Software development: web, mobile and desktop apps | TradeHut',
    metaDescription:
        'Custom web apps, mobile apps, e-commerce stores, APIs and desktop software, designed, built and maintained by TradeHut in Ghana.',
    headline: 'Software built for how your business actually works',
    intro: 'Web apps, mobile apps, online stores and APIs, from first workshop to launch and ongoing maintenance. We run our own products in production, so we build yours the same way.',
    request: 'project',
    primaryCta: 'Request a quote',
    facts: [
        { label: 'Typical timeline', value: '4 to 12 weeks' },
        { label: 'After launch', value: '6 months maintenance included' },
        { label: 'Projects from', value: 'GHC 5,000' },
    ],
    offerings: [
        {
            title: 'Web applications',
            description: 'Dashboards, portals, SaaS products and internal tools.',
            items: ['Single-page and progressive web apps', 'SaaS products', 'Admin dashboards', 'Third-party integrations'],
            detail: 'React, Node.js, Django',
        },
        {
            title: 'Mobile apps',
            description: 'Cross-platform and native apps for iOS and Android.',
            items: ['Flutter and React Native', 'Native iOS and Android', 'App Store and Play Store release'],
            detail: 'Flutter, React Native, Swift, Kotlin',
        },
        {
            title: 'E-commerce',
            description: 'Online stores with payments, stock and order tracking.',
            items: ['Shopify and custom storefronts', 'Payment gateway integration', 'Inventory and order management'],
            detail: 'Shopify, WooCommerce, Stripe',
        },
        {
            title: 'Websites',
            description: 'Fast, accessible, mobile-first marketing sites.',
            items: ['Responsive design', 'Search engine optimisation', 'Accessibility', 'Performance tuning'],
        },
        {
            title: 'APIs and backends',
            description: 'The services and data layer behind your product.',
            items: ['REST and GraphQL APIs', 'Database design', 'Authentication', 'Third-party integrations'],
            detail: 'Node.js, Express, PostgreSQL',
        },
        {
            title: 'Desktop software',
            description: 'Cross-platform desktop tools and system integrations.',
            items: ['Electron apps', 'Windows, macOS and Linux', 'Integration with existing systems'],
            detail: 'Electron, Python, C#',
        },
    ],
    process: [
        { title: 'Discovery', description: 'We map your goals, users and constraints, then agree scope and budget.' },
        { title: 'Design', description: 'Wireframes and a clickable prototype you can test before we write code.' },
        { title: 'Build', description: 'Frontend, backend and data in short cycles, with a demo at the end of each.' },
        { title: 'Test', description: 'Automated tests plus acceptance testing with your team.' },
        { title: 'Launch', description: 'Hosting, domain, SSL and store submissions handled for you.' },
        { title: 'Maintain', description: 'Fixes, updates and performance work once you are live.' },
    ],
    pricing: {
        note: 'Every project is quoted after a free discovery call. Packages are a starting point.',
        packages: [
            {
                name: 'Starter',
                price: 'GHC 5,000',
                summary: 'A focused site or small app.',
                features: ['Up to 5 pages or screens', 'Responsive design', 'Contact form', '3 months support'],
            },
            {
                name: 'Professional',
                price: 'GHC 15,000',
                summary: 'A custom product with integrations.',
                features: [
                    'Up to 15 pages or screens',
                    'Custom design',
                    'Payment integration',
                    'Performance optimisation',
                    '6 months support',
                ],
                recommended: true,
            },
            {
                name: 'Enterprise',
                price: 'GHC 35,000+',
                summary: 'Full platforms and complex systems.',
                features: [
                    'Unlimited pages or screens',
                    'E-commerce and API integrations',
                    'Analytics',
                    '12 months priority maintenance',
                    'Dedicated project manager',
                ],
            },
        ],
    },
    faqs: [
        {
            question: 'What technologies do you use?',
            answer: 'Mostly React, React Native, Flutter, Node.js and Django, but we pick the stack that fits your project and team.',
        },
        {
            question: 'Do you handle hosting and app store releases?',
            answer: 'Yes. We set up hosting on AWS, Vercel or your provider of choice, and submit to the App Store and Google Play.',
        },
        {
            question: 'Can you maintain an app someone else built?',
            answer: 'Yes. We start with a short code review, then offer a maintenance plan to keep it updated and secure.',
        },
        {
            question: 'Who owns the code?',
            answer: 'You do. The source code and accounts are handed over to you at launch.',
        },
    ],
};

const deviceRepair: ServiceConfig = {
    slug: 'device-repair',
    path: '/services/device-repair',
    name: 'Device repair',
    short: 'Phones, laptops, tablets and desktops',
    metaTitle: 'Phone, laptop and tablet repair in Ghana | TradeHut',
    metaDescription:
        'Screen, battery, charging port and motherboard repairs for phones, laptops, tablets and desktops. Free diagnosis, 90-day warranty.',
    headline: 'Phone, laptop and tablet repairs, done right the first time',
    intro: 'Cracked screens, tired batteries, dead charging ports and water damage. Bring your device in for a free diagnosis and a fixed quote before any work starts.',
    request: 'repair',
    primaryCta: 'Book a repair',
    facts: [
        { label: 'Most repairs', value: '2 to 4 hours' },
        { label: 'Warranty', value: '90 days, parts and labour' },
        { label: 'Diagnosis', value: 'Free' },
    ],
    offerings: [
        {
            title: 'Smartphones',
            description: 'iPhone, Samsung and other Android phones.',
            items: ['Screen replacement', 'Battery replacement', 'Charging port repair', 'Camera repair', 'Water damage'],
        },
        {
            title: 'Laptops',
            description: 'MacBooks and Windows laptops.',
            items: ['Screen repair', 'Keyboard replacement', 'SSD and RAM upgrades', 'Motherboard repair'],
        },
        {
            title: 'Tablets',
            description: 'iPad and Android tablets.',
            items: ['Screen replacement', 'Battery service', 'Charging issues', 'Button repair', 'Software fixes'],
        },
        {
            title: 'Desktops',
            description: 'Towers and all-in-ones.',
            items: ['Hardware upgrades', 'Virus removal', 'OS installation', 'Data recovery'],
        },
    ],
    process: [
        { title: 'Drop off', description: 'Bring your device in, or book a pickup.' },
        { title: 'Free diagnosis', description: 'We find the fault and give you a fixed quote.' },
        { title: 'You approve', description: 'Nothing is repaired until you say yes to the price.' },
        { title: 'Repair', description: 'Fixed with original or high-grade parts, your choice.' },
        { title: 'Quality check', description: 'We test every function before calling you.' },
        { title: 'Collect', description: 'Pick up your device with a 90-day warranty.' },
    ],
    pricing: {
        from: 'GHC 500',
        note: 'Your exact price is confirmed after the free diagnosis, before any work starts.',
        factors: ['Device type and model', 'Severity of damage', 'Parts required', 'How urgently you need it'],
    },
    faqs: [
        {
            question: 'Do you use original parts?',
            answer: 'We offer original manufacturer parts and high-quality alternatives. We explain the difference in price and lifespan and you choose.',
        },
        {
            question: 'How long does a repair take?',
            answer: 'Most common repairs take 2 to 4 hours. Complex repairs or parts we need to order can take 1 to 2 business days.',
        },
        {
            question: 'Is there a warranty?',
            answer: 'Yes. Every repair has a 90-day warranty on parts and labour.',
        },
        {
            question: 'Will I lose my data?',
            answer: 'Most repairs do not touch your data. If a repair could, we tell you first so you can back up.',
        },
    ],
};

const itSolutions: ServiceConfig = {
    slug: 'it-solutions',
    path: '/services/it-solutions',
    name: 'IT solutions',
    short: 'Networks, cloud, security and servers',
    metaTitle: 'Business IT: networks, cloud, security and servers | TradeHut',
    metaDescription:
        'Network setup, cloud migration, cybersecurity and server management for businesses in Ghana, on a monthly plan.',
    headline: 'IT infrastructure that stays out of your way',
    intro: 'We design, set up and look after the networks, cloud services, security and servers your business runs on, so your team can get on with its work.',
    request: 'business',
    primaryCta: 'Book a consultation',
    facts: [
        { label: 'Engagement', value: 'Monthly plan' },
        { label: 'Cover', value: 'SLA-backed' },
        { label: 'Plans from', value: 'GHC 3,000 / month' },
    ],
    offerings: [
        {
            title: 'Network infrastructure',
            description: 'Wired and wireless networks designed for your space and headcount.',
            items: ['Network design and setup', 'Router and switch configuration', 'Office Wi-Fi', 'VPN for remote staff'],
        },
        {
            title: 'Cloud',
            description: 'Move to the cloud and keep costs and access under control.',
            items: ['Cloud migration', 'AWS and Azure setup', 'Cloud backup', 'SaaS rollout'],
        },
        {
            title: 'Cybersecurity',
            description: 'Find the gaps and close them.',
            items: ['Security audits', 'Firewall setup', 'Endpoint protection', 'Data encryption', 'Staff training'],
        },
        {
            title: 'Server management',
            description: 'Setup, monitoring and recovery for on-premise and cloud servers.',
            items: ['Server setup', 'Performance tuning', 'Backups', 'Disaster recovery', 'Monitoring'],
        },
    ],
    process: [
        { title: 'Assess', description: 'A consultation and audit of what you have today.' },
        { title: 'Propose', description: 'A written plan with costs, priorities and timelines.' },
        { title: 'Implement', description: 'We set up and migrate with minimal downtime.' },
        { title: 'Optimise', description: 'Testing and tuning once everything is live.' },
        { title: 'Hand over', description: 'Documentation and training for your team.' },
        { title: 'Support', description: 'Ongoing monitoring and maintenance under your plan.' },
    ],
    pricing: {
        from: 'GHC 3,000',
        unit: '/ month',
        note: 'Plans are sized to your business after the initial assessment.',
        factors: ['Business size and needs', 'Number of users and devices', 'Service level agreement', 'Support hours required'],
    },
    faqs: [
        {
            question: 'What size of business do you work with?',
            answer: 'From small offices to multi-site companies. Plans scale with the number of users, devices and locations.',
        },
        {
            question: 'Do you offer out-of-hours support?',
            answer: 'Yes. Critical systems can be monitored around the clock, and emergency support is part of every plan.',
        },
        {
            question: 'Can you work with our existing systems?',
            answer: 'Yes. We start from what you already have and plan upgrades only where they pay off.',
        },
    ],
};

const techSupport: ServiceConfig = {
    slug: 'tech-support',
    path: '/services/tech-support',
    name: 'Tech support',
    short: 'Remote, on-site and managed support',
    metaTitle: 'Remote and on-site tech support | TradeHut',
    metaDescription:
        'Remote, on-site and managed IT support for homes and businesses in Ghana. Software issues, hardware, networks and security.',
    headline: 'Tech support from people who pick up the phone',
    intro: 'Remote help for quick fixes, a technician on site when it needs hands, or a managed plan that acts as your IT department.',
    request: 'business',
    primaryCta: 'Request support',
    facts: [
        { label: 'Remote support', value: '24/7' },
        { label: 'On-site', value: 'Business hours and emergencies' },
        { label: 'Plans from', value: 'GHC 1,000 / month' },
    ],
    offerings: [
        {
            title: 'Remote support',
            description: 'We connect to your device securely and fix it while you watch.',
            items: ['Remote desktop', 'Troubleshooting', 'Emergency response', 'System monitoring'],
            detail: 'Available 24/7',
        },
        {
            title: 'On-site support',
            description: 'A technician at your home or office.',
            items: ['Hardware installation', 'Network setup', 'System configuration', 'Training sessions'],
            detail: 'Business hours, plus emergencies',
        },
        {
            title: 'Software support',
            description: 'Installs, updates and the problems that come with them.',
            items: ['Software installation', 'Updates and patches', 'Virus removal', 'Data recovery'],
            detail: 'Available 24/7 remotely',
        },
        {
            title: 'Managed IT',
            description: 'Ongoing care for your whole setup on a monthly plan.',
            items: ['Proactive monitoring', 'Scheduled maintenance', 'Security updates', 'Backup management'],
            detail: 'Custom SLA',
        },
    ],
    process: [
        { title: 'Get in touch', description: `Call ${CONTACT_PHONE} or send a request below.` },
        { title: 'Describe the issue', description: 'A technician asks the right questions up front.' },
        { title: 'Diagnose', description: 'Most problems are diagnosed remotely in one session.' },
        { title: 'Resolve', description: 'Fixed remotely, or we book an on-site visit.' },
        { title: 'Follow up', description: 'We check back to make sure it stayed fixed.' },
        { title: 'Prevent', description: 'You get notes on what happened and how to avoid it.' },
    ],
    pricing: {
        from: 'GHC 1,000',
        unit: '/ month',
        note: 'One-off support is quoted per job. Monthly plans include priority response.',
        factors: ['Number of users and devices', 'Remote, on-site or both', 'Response time you need'],
    },
    faqs: [
        {
            question: 'How quickly do you respond?',
            answer: 'Emergencies within 1 hour, standard requests within 4 hours, and scheduled maintenance as agreed in your plan.',
        },
        {
            question: 'What is covered?',
            answer: 'Hardware and software issues, network problems, security concerns and general IT advice.',
        },
        {
            question: 'Do you support Mac and Linux?',
            answer: 'Yes. We support Windows, macOS and common Linux distributions.',
        },
    ],
};

export const services: ServiceConfig[] = [softwareDevelopment, deviceRepair, itSolutions, techSupport];

export const serviceBySlug = (slug: string) => {
    const service = services.find((s) => s.slug === slug);
    if (!service) throw new Error(`Unknown service: ${slug}`);
    return service;
};
