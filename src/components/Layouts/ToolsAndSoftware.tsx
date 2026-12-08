import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ownProducts, clientWork } from '../../data/products';
import ProductFeature from '../Products/ProductFeature';
import ClientWorkList from '../Products/ClientWorkList';

const ToolsAndSoftware: React.FC = () => (
    <section id="products" aria-labelledby="products-heading" className="border-t border-white/5 bg-slate-950 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <header className="max-w-2xl">
                <h2 id="products-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Software we build and run
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-400">
                    Two products we own and operate ourselves, and the platforms we've shipped for clients.
                </p>
            </header>

            <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
                {ownProducts.map((product, i) => (
                    <ProductFeature key={product.slug} product={product} reversed={i % 2 === 1} />
                ))}
            </div>

            <div className="mt-28 sm:mt-36">
                <div className="mb-6 flex items-end justify-between gap-4">
                    <h3 className="text-xl font-semibold text-white">Client work</h3>
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                    >
                        All projects
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>
                <ClientWorkList items={clientWork} />
            </div>
        </div>
    </section>
);

export default ToolsAndSoftware;
