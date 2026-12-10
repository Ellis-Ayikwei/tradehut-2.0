import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Product, displayHost } from '../../data/products';

/** Compact, scannable rows for client projects: name, what it is, stack, link. */
const ClientWorkList: React.FC<{ items: Product[] }> = ({ items }) => (
    <ul className="divide-y divide-white/10 border-y border-white/10">
        {items.map((p) => (
            <li key={p.slug}>
                <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-1 py-5 transition-colors hover:bg-white/[0.02] focus:outline-none focus-visible:bg-white/[0.04] sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-2"
                >
                    <span className="text-base font-medium text-white sm:col-span-3">{p.name}</span>
                    <span className="text-sm text-slate-400 sm:col-span-5">{p.tagline}</span>
                    <span className="text-sm text-slate-500 sm:col-span-3">{p.stack?.join(' · ')}</span>
                    <span className="flex items-center gap-1 text-sm text-slate-400 group-hover:text-white sm:col-span-1 sm:justify-end">
                        <span className="sm:sr-only">{displayHost(p.url)}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                </a>
            </li>
        ))}
    </ul>
);

export default ClientWorkList;
