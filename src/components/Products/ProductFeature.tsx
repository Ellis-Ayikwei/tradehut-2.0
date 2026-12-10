import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Product, displayHost } from '../../data/products';

interface ProductFeatureProps {
    product: Product;
    /** Put the preview on the left instead of the right (desktop only). */
    reversed?: boolean;
    headingLevel?: 'h3' | 'h2';
    /** Hide the screenshot, e.g. when the same image is already on the page. */
    hideImage?: boolean;
}

const ProductFeature: React.FC<ProductFeatureProps> = ({ product, reversed = false, headingLevel = 'h3', hideImage = false }) => {
    const Heading = headingLevel;
    const image = hideImage ? undefined : product.image;
    return (
        <article className={image ? 'grid items-center gap-10 lg:grid-cols-2 lg:gap-16' : 'max-w-2xl'}>
            <div className={reversed && image ? 'lg:order-2' : undefined}>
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
                    {product.stack && <p className="text-sm text-slate-500">Built with {product.stack.join(', ')}</p>}
                </div>
            </div>

            {image && (
                <div className={reversed ? 'lg:order-1' : undefined}>
                    <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-xl border border-white/10 shadow-2xl shadow-black/40"
                    />
                </div>
            )}
        </article>
    );
};

export default ProductFeature;
