import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { ArrowRight, Check, ChevronDown, Phone } from 'lucide-react';
import ServiceRequestDialog from './ServiceRequestDialog';
import { CONTACT_PHONE, CONTACT_PHONE_HREF, ServiceConfig, services } from '../../data/services';
import { usePageMeta } from '../../hooks/usePageMeta';

const container = 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8';
const primaryButton =
    'inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';
const secondaryButton =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand';

const SectionHeading: React.FC<{ id: string; title: string; lead?: string }> = ({ id, title, lead }) => (
    <div className="max-w-2xl">
        <h2 id={id} className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {title}
        </h2>
        {lead && <p className="mt-3 text-base leading-relaxed text-slate-400">{lead}</p>}
    </div>
);

const ServicePage: React.FC<{ service: ServiceConfig }> = ({ service }) => {
    const [dialog, setDialog] = useState<{ open: boolean; offering?: string }>({ open: false });
    const openRequest = (offering?: string) => setDialog({ open: true, offering });

    const jsonLd = useMemo(
        () => ({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name,
            description: service.metaDescription,
            provider: { '@type': 'LocalBusiness', name: 'TradeHut', telephone: CONTACT_PHONE, areaServed: 'GH' },
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: service.name,
                itemListElement: service.offerings.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.title } })),
            },
        }),
        [service],
    );
    usePageMeta({ title: service.metaTitle, description: service.metaDescription, path: service.path, jsonLd });

    const related = services.filter((s) => s.slug !== service.slug);
    const { pricing } = service;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-300">
            <main>
                {/* Hero */}
                <section className={`${container} pb-16 pt-32 sm:pb-20 sm:pt-40`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                        <ol className="flex items-center gap-2">
                            <li>
                                <Link to="/" className="hover:text-white">
                                    Home
                                </Link>
                            </li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-slate-300">
                                {service.name}
                            </li>
                        </ol>
                    </nav>

                    <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">{service.headline}</h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">{service.intro}</p>

                    <div className="mt-10 flex flex-wrap gap-3">
                        <button type="button" onClick={() => openRequest()} className={primaryButton}>
                            {service.primaryCta}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <a href="#pricing" className={secondaryButton}>
                            See pricing
                        </a>
                    </div>

                    <dl className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                        {service.facts.map((f) => (
                            <div key={f.label} className="bg-slate-950 px-6 py-5">
                                <dt className="text-sm text-slate-500">{f.label}</dt>
                                <dd className="mt-1 text-base font-medium text-white">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* Offerings */}
                <section aria-labelledby="offerings-heading" className="border-t border-white/5 py-20 sm:py-28">
                    <div className={container}>
                        <SectionHeading id="offerings-heading" title="What we cover" />
                        <div className="mt-12 grid gap-x-12 sm:grid-cols-2">
                            {service.offerings.map((o) => (
                                <article key={o.title} className="border-t border-white/10 py-8">
                                    <div className="flex items-baseline justify-between gap-4">
                                        <h3 className="text-lg font-semibold text-white">{o.title}</h3>
                                        {o.detail && <p className="text-right text-sm text-slate-500">{o.detail}</p>}
                                    </div>
                                    <p className="mt-2 text-slate-400">{o.description}</p>
                                    <ul className="mt-5 grid gap-2 text-sm text-slate-300">
                                        {o.items.map((item) => (
                                            <li key={item} className="flex gap-2.5">
                                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <button
                                        type="button"
                                        onClick={() => openRequest(o.title)}
                                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white underline-offset-4 hover:underline focus:outline-none focus-visible:underline"
                                    >
                                        {service.primaryCta}
                                        <span className="sr-only"> for {o.title.toLowerCase()}</span>
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process */}
                <section aria-labelledby="process-heading" className="border-t border-white/5 py-20 sm:py-28">
                    <div className={container}>
                        <SectionHeading id="process-heading" title="How it works" />
                        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {service.process.map((step, i) => (
                                <li key={step.title} className="border-t border-white/10 pt-6">
                                    <span className="text-sm font-medium tabular-nums text-brand-light">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="mt-2 text-base font-semibold text-white">{step.title}</h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{step.description}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Pricing */}
                <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 border-t border-white/5 py-20 sm:py-28">
                    <div className={container}>
                        <SectionHeading id="pricing-heading" title="Pricing" lead={pricing.note} />

                        {pricing.packages ? (
                            <div className="mt-12 grid gap-6 lg:grid-cols-3">
                                {pricing.packages.map((pkg) => (
                                    <div
                                        key={pkg.name}
                                        className={`flex flex-col rounded-xl border p-7 ${
                                            pkg.recommended ? 'border-brand bg-brand/[0.04]' : 'border-white/10'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <h3 className="text-base font-semibold text-white">{pkg.name}</h3>
                                            {pkg.recommended && <span className="text-xs font-medium text-brand-light">Most chosen</span>}
                                        </div>
                                        <p className="mt-1 text-sm text-slate-400">{pkg.summary}</p>
                                        <p className="mt-6 text-3xl font-semibold tracking-tight text-white">
                                            <span className="text-base font-normal text-slate-400">from </span>
                                            {pkg.price}
                                        </p>
                                        <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-300">
                                            {pkg.features.map((f) => (
                                                <li key={f} className="flex gap-2.5">
                                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                        <button
                                            type="button"
                                            onClick={() => openRequest()}
                                            className={`mt-8 ${pkg.recommended ? primaryButton : secondaryButton}`}
                                        >
                                            {service.primaryCta}
                                            <span className="sr-only"> for the {pkg.name} package</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="mt-12 grid gap-10 rounded-xl border border-white/10 p-8 sm:p-10 lg:grid-cols-2">
                                <div>
                                    <p className="text-sm text-slate-500">Starting from</p>
                                    <p className="mt-2 text-4xl font-semibold tracking-tight text-white">
                                        {pricing.from}
                                        {pricing.unit && <span className="text-lg font-normal text-slate-400"> {pricing.unit}</span>}
                                    </p>
                                    <button type="button" onClick={() => openRequest()} className={`mt-8 ${primaryButton}`}>
                                        {service.primaryCta}
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </div>
                                {pricing.factors && (
                                    <div>
                                        <h3 className="text-sm font-medium text-white">What affects the price</h3>
                                        <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                                            {pricing.factors.map((f) => (
                                                <li key={f} className="flex gap-2.5">
                                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* FAQ */}
                <section aria-labelledby="faq-heading" className="border-t border-white/5 py-20 sm:py-28">
                    <div className={`${container} grid gap-12 lg:grid-cols-3`}>
                        <SectionHeading id="faq-heading" title="Questions" />
                        <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-2">
                            {service.faqs.map((faq) => (
                                <Disclosure key={faq.question} as="div" className="py-5">
                                    <DisclosureButton className="group flex w-full items-center justify-between gap-4 text-left text-base font-medium text-white focus-visible:outline-none data-[focus]:text-brand-light">
                                        {faq.question}
                                        <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-data-[open]:rotate-180" aria-hidden="true" />
                                    </DisclosureButton>
                                    <DisclosurePanel className="mt-3 max-w-prose leading-relaxed text-slate-400">{faq.answer}</DisclosurePanel>
                                </Disclosure>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Closing CTA + related */}
                <section className="border-t border-white/5 py-20 sm:py-28">
                    <div className={container}>
                        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 p-8 sm:p-10 lg:flex-row lg:items-center">
                            <div>
                                <h2 className="text-2xl font-semibold tracking-tight text-white">Ready when you are</h2>
                                <p className="mt-2 text-slate-400">Send a request and we'll reply within one business day, or call us now.</p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <button type="button" onClick={() => openRequest()} className={primaryButton}>
                                    {service.primaryCta}
                                </button>
                                <a href={CONTACT_PHONE_HREF} className={secondaryButton}>
                                    <Phone className="h-4 w-4" aria-hidden="true" />
                                    {CONTACT_PHONE}
                                </a>
                            </div>
                        </div>

                        <nav aria-labelledby="related-heading" className="mt-20">
                            <h2 id="related-heading" className="text-sm font-medium text-slate-400">
                                Other services
                            </h2>
                            <ul className="mt-4 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                                {related.map((s) => (
                                    <li key={s.slug} className="bg-slate-950">
                                        <Link
                                            to={s.path}
                                            className="group flex h-full items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:bg-white/[0.05]"
                                        >
                                            <span className="font-medium text-white">{s.name}</span>
                                            <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </section>
            </main>


            <ServiceRequestDialog
                service={service}
                open={dialog.open}
                initialService={dialog.offering}
                onClose={() => setDialog((d) => ({ ...d, open: false }))}
            />
        </div>
    );
};

export default ServicePage;
