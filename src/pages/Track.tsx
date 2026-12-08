import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Loader2, Phone } from 'lucide-react';
import { sendTelegramMessage } from '../utils/telegram';
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * Online tracking isn't live yet (the backend's /api/repairs/track endpoint is
 * a stub), so this page sends a status request to the team instead of showing
 * a made-up timeline. Swap in a real lookup once that endpoint returns data.
 */

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
    'block w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand';

const Track: React.FC = () => {
    usePageMeta({ title: 'Repair status | TradeHut', description: 'Ask for an update on a TradeHut repair.', path: '/track' });
    const id = useId();
    const [status, setStatus] = useState<Status>('idle');
    const [fields, setFields] = useState({ reference: '', name: '', phone: '' });
    const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement>) => setFields((f) => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        const ok = await sendTelegramMessage(
            ['Repair status request (/track)', '', `Reference or device: ${fields.reference}`, `Name: ${fields.name}`, `Phone: ${fields.phone}`].join('\n'),
        );
        setStatus(ok ? 'success' : 'error');
    };

    return (
        <main className="min-h-screen bg-slate-950">
            <div className="mx-auto max-w-2xl px-4 pb-24 pt-32 sm:px-6">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Home
                </Link>

                <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white">Repair status</h1>
                <p className="mt-4 text-lg leading-relaxed text-slate-400">
                    Online tracking is on its way. For now, send us your details and we'll get back to you with an update, or call{' '}
                    <a href={CONTACT_PHONE_HREF} className="text-white underline underline-offset-4">
                        {CONTACT_PHONE}
                    </a>
                    .
                </p>

                {status === 'success' ? (
                    <div role="status" className="mt-10 flex gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-5 text-emerald-100">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                        <p>Thanks. We've got your request and will be in touch with an update.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="mt-10 space-y-5 rounded-xl border border-white/10 p-6 sm:p-8">
                        <div>
                            <label htmlFor={`${id}-ref`} className="mb-1.5 block text-sm font-medium text-slate-300">
                                Repair reference or device
                            </label>
                            <input id={`${id}-ref`} required value={fields.reference} onChange={set('reference')} placeholder="e.g. 2041, or iPhone 13 screen" className={inputClass} />
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium text-slate-300">
                                    Name
                                </label>
                                <input id={`${id}-name`} required autoComplete="name" value={fields.name} onChange={set('name')} className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-medium text-slate-300">
                                    Phone
                                </label>
                                <input id={`${id}-phone`} required type="tel" autoComplete="tel" value={fields.phone} onChange={set('phone')} className={inputClass} />
                            </div>
                        </div>

                        {status === 'error' && (
                            <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                                We couldn't send your request. Please try again, or call{' '}
                                <a href={CONTACT_PHONE_HREF} className="font-medium text-white underline underline-offset-4">
                                    {CONTACT_PHONE}
                                </a>
                                .
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-70"
                            >
                                {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                                {status === 'submitting' ? 'Sending' : 'Request an update'}
                            </button>
                            <a href={CONTACT_PHONE_HREF} className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white">
                                <Phone className="h-4 w-4" aria-hidden="true" />
                                Call instead
                            </a>
                        </div>
                    </form>
                )}
            </div>
        </main>
    );
};

export default Track;
