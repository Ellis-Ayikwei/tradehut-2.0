import React from 'react';

/**
 * Lightweight, static UI illustrations of our products. We draw these instead of
 * embedding iframes: iframes load the whole remote site, are often blocked by
 * X-Frame-Options, and steal scroll on mobile.
 */

const BrowserFrame: React.FC<{ host: string; children: React.ReactNode }> = ({ host, children }) => (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 border-b border-white/10 bg-slate-900/80 px-4 py-2.5">
            <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <div className="mx-auto w-full max-w-[16rem] truncate rounded-md bg-white/5 px-3 py-1 text-center text-xs text-slate-400">
                {host}
            </div>
            <div className="w-[42px]" />
        </div>
        <div className="p-5 sm:p-6">{children}</div>
    </div>
);

const verifyRows = [
    { email: 'ama.owusu@gmail.com', result: 'Deliverable', tone: 'text-emerald-400 bg-emerald-400/10' },
    { email: 'promo@tempinbox.dev', result: 'Disposable', tone: 'text-amber-300 bg-amber-300/10' },
    { email: 'kwame@oldcompany.co', result: 'No mail server', tone: 'text-rose-400 bg-rose-400/10' },
    { email: 'sales@miradrinks.com', result: 'Deliverable', tone: 'text-emerald-400 bg-emerald-400/10' },
];

const ScrubiMailPreview: React.FC = () => (
    <BrowserFrame host="scrubimail.com">
        <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-200">Verify list</p>
            <span className="rounded-md bg-brand px-2.5 py-1 text-xs font-medium text-white">Run check</span>
        </div>
        <div className="mt-4 divide-y divide-white/5 rounded-lg border border-white/10">
            {verifyRows.map((row) => (
                <div key={row.email} className="flex items-center justify-between gap-3 px-3 py-2.5">
                    <span className="truncate font-mono text-xs text-slate-300">{row.email}</span>
                    <span className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-medium ${row.tone}`}>{row.result}</span>
                </div>
            ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/2 rounded-full bg-emerald-400" />
            </div>
            <span className="text-xs tabular-nums text-slate-400">2 of 4 safe to send</span>
        </div>
    </BrowserFrame>
);

const StorePreview: React.FC = () => (
    <BrowserFrame host="tradehut.com">
        <div className="flex flex-wrap gap-2">
            {['Phones', 'Laptops', 'Tablets', 'Accessories'].map((c, i) => (
                <span
                    key={c}
                    className={`rounded-md px-2.5 py-1 text-xs ${i === 0 ? 'bg-white text-slate-900' : 'bg-white/5 text-slate-400'}`}
                >
                    {c}
                </span>
            ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border border-white/10 p-2.5">
                    <div className="aspect-square rounded-md bg-gradient-to-b from-white/10 to-white/[0.03]" />
                    <div className="mt-2.5 h-2 w-4/5 rounded bg-white/15" />
                    <div className="mt-1.5 h-2 w-1/2 rounded bg-white/10" />
                </div>
            ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-white/10 px-3 py-2.5">
            <div className="min-w-0">
                <p className="text-xs font-medium text-slate-200">Repair #2041</p>
                <p className="truncate text-[11px] text-slate-400">Screen replacement</p>
            </div>
            <ol className="flex items-center gap-1.5" aria-hidden="true">
                <li className="h-1.5 w-6 rounded-full bg-brand" />
                <li className="h-1.5 w-6 rounded-full bg-brand" />
                <li className="h-1.5 w-6 rounded-full bg-white/15" />
            </ol>
        </div>
    </BrowserFrame>
);

const previews: Record<string, React.FC> = {
    scrubimail: ScrubiMailPreview,
    'tradehut-store': StorePreview,
};

const ProductPreview: React.FC<{ slug: string; name: string }> = ({ slug, name }) => {
    const Preview = previews[slug];
    if (!Preview) return null;
    return (
        <div role="img" aria-label={`Illustration of the ${name} interface`}>
            <div aria-hidden="true">
                <Preview />
            </div>
        </div>
    );
};

export default ProductPreview;
