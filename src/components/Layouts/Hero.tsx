import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ContactModal from './ContactModal';
import { services } from '../../data/services';
import { products } from '../../data/products';

const scrubimail = products.find((p) => p.slug === 'scrubimail');

export default function Hero() {
    const [contactOpen, setContactOpen] = useState(false);

    return (
        <>
            <section className="bg-slate-950 pt-16">
                <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-8 lg:pb-28">
                    <div>
                        {scrubimail && (
                            <a
                                href={scrubimail.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300 transition-colors hover:border-white/20 hover:text-white"
                            >
                                <span className="font-medium text-brand-light">New</span>
                                <span>ScrubiMail email verification is live</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                        )}

                        <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl xl:text-6xl">
                            Effortless technology, expertly managed.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                            Software engineering, AI and device repair under one roof. We build custom software and automation for businesses
                            and fix the devices they run on, across Ghana.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() => setContactOpen(true)}
                                className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                            >
                                Get a free quote
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <a
                                href="#services"
                                className="inline-flex items-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                            >
                                Explore services
                            </a>
                        </div>
                    </div>

                    {scrubimail?.image && (
                        <img
                            src={scrubimail.image.src}
                            alt={scrubimail.image.alt}
                            width={scrubimail.image.width}
                            height={scrubimail.image.height}
                            className="h-auto w-full"
                        />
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
