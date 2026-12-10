import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { ArrowRight, ArrowUpRight, ShoppingBag } from 'lucide-react';
import ContactModal from './ContactModal';
import { services } from '../../data/services';
import { products, TRADEHUT_STORE_URL, displayHost } from '../../data/products';

const scrubimail = products.find((p) => p.slug === 'scrubimail');
/** Every project with a real screenshot, our own products first. */
const showcase = products.filter((p) => p.image);

export default function Hero() {
    const [contactOpen, setContactOpen] = useState(false);

    return (
        <>
            <section className="bg-slate-950 pt-16">
                <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:pb-28">
                    <div>
                        {scrubimail && (
                            <a
                                href={scrubimail.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300 transition-colors hover:border-white/20 hover:text-white"
                            >
                                <span className="font-medium text-brand-light">New</span>
                                <span>ScrubiMail now verifies and sends email</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                        )}

                        <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                            Effortless technology, expertly managed.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                            Software engineering, AI and device repair under one roof. We build software for businesses, fix the devices they
                            run on, and run our own store in Ghana.
                        </p>

                        <div className="mt-10">
                            <a
                                href={TRADEHUT_STORE_URL}
                                className="group inline-flex items-center gap-3 rounded-xl bg-brand px-6 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                            >
                                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                                Shop the TradeHut Store
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                            </a>
                            <p className="mt-3 text-sm text-slate-400">
                                Deals, Bid Central and requests for quote at {displayHost(TRADEHUT_STORE_URL)}
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <button
                                type="button"
                                onClick={() => setContactOpen(true)}
                                className="inline-flex items-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5"
                            >
                                Get a free quote
                            </button>
                            <a href="#services" className="text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline">
                                Explore services
                            </a>
                        </div>
                    </div>

                    {showcase.length > 0 && (
                        <TabGroup>
                            <TabList aria-label="Projects we've built" className="flex flex-wrap gap-2">
                                {showcase.map((p) => (
                                    <Tab
                                        key={p.slug}
                                        className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white focus:outline-none data-[selected]:border-white data-[selected]:bg-white data-[selected]:text-slate-900 data-[focus]:outline data-[focus]:outline-2 data-[focus]:outline-offset-2 data-[focus]:outline-brand-light"
                                    >
                                        {p.name}
                                    </Tab>
                                ))}
                            </TabList>
                            <TabPanels className="mt-4">
                                {showcase.map((p, i) => (
                                    <TabPanel key={p.slug} className="focus:outline-none">
                                        <a
                                            href={p.url}
                                            target={p.url === TRADEHUT_STORE_URL ? undefined : '_blank'}
                                            rel="noopener noreferrer"
                                            className="group block overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/40"
                                        >
                                            <img
                                                src={p.image!.src}
                                                alt={p.image!.alt}
                                                width={p.image!.width}
                                                height={p.image!.height}
                                                loading={i === 0 ? 'eager' : 'lazy'}
                                                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
                                            />
                                        </a>
                                        <div className="mt-3 flex items-center justify-between gap-4 text-sm">
                                            <p className="text-slate-400">
                                                <span className="font-medium text-white">{p.name}</span> · {p.kind === 'own' ? 'Our product' : 'Client work'}
                                            </p>
                                            <a
                                                href={p.url}
                                                target={p.url === TRADEHUT_STORE_URL ? undefined : '_blank'}
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                                            >
                                                {displayHost(p.url)}
                                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                            </a>
                                        </div>
                                    </TabPanel>
                                ))}
                            </TabPanels>
                        </TabGroup>
                    )}
                </div>
            </section>

            <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 border-t border-white/5 bg-slate-950 py-20 sm:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <h2 id="services-heading" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        What we do
                    </h2>
                    <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((s) => (
                            <li key={s.slug} className="bg-slate-950">
                                <Link
                                    to={s.path}
                                    className="group flex h-full flex-col p-6 transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:bg-white/[0.05]"
                                >
                                    <span className="text-base font-semibold text-white">{s.name}</span>
                                    <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{s.short}</span>
                                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 group-hover:text-white">
                                        Learn more
                                        <span className="sr-only"> about {s.name.toLowerCase()}</span>
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
        </>
    );
}
