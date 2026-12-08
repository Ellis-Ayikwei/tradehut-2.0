import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ownProducts, clientWork } from '../data/products';
import ProductFeature from '../components/Products/ProductFeature';
import ClientWorkList from '../components/Products/ClientWorkList';
import { usePageMeta } from '../hooks/usePageMeta';

const AllProjects: React.FC = () => {
    usePageMeta({
        title: 'Products and projects | TradeHut',
        description: 'ScrubiMail, the TradeHut Store and the web and mobile platforms TradeHut has built for clients.',
        path: '/projects',
    });

    return (
        <div className="min-h-screen bg-slate-950">
            <main className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Home
                </Link>

                <header className="mt-8 max-w-2xl">
                    <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Products and projects</h1>
                    <p className="mt-5 text-lg leading-relaxed text-slate-400">
                        We build software for our own business and for clients. Here's what's live today.
                    </p>
                </header>

                <section aria-labelledby="own-heading" className="mt-20">
                    <h2 id="own-heading" className="border-b border-white/10 pb-4 text-sm font-medium text-slate-400">
                        Our products
                    </h2>
                    <div className="mt-14 space-y-24 sm:space-y-32">
                        {ownProducts.map((product, i) => (
                            <ProductFeature key={product.slug} product={product} reversed={i % 2 === 1} />
                        ))}
                    </div>
                </section>

                <section aria-labelledby="client-heading" className="mt-32">
                    <h2 id="client-heading" className="pb-4 text-sm font-medium text-slate-400">
                        Client work
                    </h2>
                    <ClientWorkList items={clientWork} />
                </section>

                <section className="mt-32 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 p-8 sm:flex-row sm:items-center sm:p-10">
                    <div>
                        <h2 className="text-xl font-semibold text-white">Need something built?</h2>
                        <p className="mt-2 text-slate-400">Tell us what you're working on and we'll reply with an approach and a quote.</p>
                    </div>
                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                        Start a project
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </section>
            </main>
        </div>
    );
};

export default AllProjects;
