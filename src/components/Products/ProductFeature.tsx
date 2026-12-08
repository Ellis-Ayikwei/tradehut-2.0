import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Product, displayHost } from '../../data/products';
import ProductPreview from './ProductPreview';

interface ProductFeatureProps {
    product: Product;
    /** Put the preview on the left instead of the right (desktop only). */
    reversed?: boolean;
    headingLevel?: 'h3' | 'h2';
}

const ProductFeature: React.FC<ProductFeatureProps> = ({ product, reversed = false, headingLevel = 'h3' }) => {
    const Heading = headingLevel;
    return (
        <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={reversed ? 'lg:order-2' : undefined}>
                <p className="text-sm font-medium text-brand-light">
                    {product.name} <span className="text-slate-500">·</span>{' '}
                    <span className="text-slate-400">{product.category}</span>
                </p>
                <Heading className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{product.tagline}</Heading>
                <p className="mt-4 text-base leading-relaxed text-slate-400">{product.summary}</p>

                {product.capabilities && (
                    <ul className="mt-6 space-y-2.5">
                        {product.capabilities.map((c) => (
                            <li key={c} className="flex gap-3 text-sm text-slate-300">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden="true" />
                                {c}
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                        Visit {displayHost(product.url)}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <p className="text-sm text-slate-500">Built with {product.stack.join(', ')}</p>
                </div>
            </div>

            <div className={reversed ? 'lg:order-1' : undefined}>
                <ProductPreview slug={product.slug} name={product.name} />
            </div>
        </article>
    );
};

export default ProductFeature;
