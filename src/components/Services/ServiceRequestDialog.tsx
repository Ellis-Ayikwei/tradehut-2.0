import React, { useEffect, useId, useState } from 'react';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { Check, Loader2, X } from 'lucide-react';
import { sendTelegramMessage } from '../../utils/telegram';
import { CONTACT_PHONE, CONTACT_PHONE_HREF, RequestKind, ServiceConfig } from '../../data/services';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Fields = Record<string, string>;

const timeWindows = ['Morning (9am to 12pm)', 'Afternoon (12pm to 5pm)', 'Evening (5pm to 8pm)'];
const budgets = ['Under GHC 10,000', 'GHC 10,000 to 25,000', 'GHC 25,000 to 50,000', 'GHC 50,000 to 100,000', 'Over GHC 100,000', 'Not sure yet'];
const timelines = ['As soon as possible', 'Within 1 month', '2 to 3 months', '3 to 6 months', 'Flexible'];

const inputClass =
    'block w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand';

const Field: React.FC<{
    label: string;
    name: string;
    fields: Fields;
    onChange: (name: string, value: string) => void;
    type?: string;
    required?: boolean;
    options?: string[];
    multiline?: boolean;
    placeholder?: string;
    autoComplete?: string;
    className?: string;
}> = ({ label, name, fields, onChange, type = 'text', required, options, multiline, placeholder, autoComplete, className }) => {
    const id = `${useId()}-${name}`;
    const common = {
        id,
        name,
        required,
        value: fields[name] ?? '',
        className: inputClass,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(name, e.target.value),
    };
    return (
        <div className={className}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-300">
                {label}
                {!required && <span className="font-normal text-slate-500"> (optional)</span>}
            </label>
            {options ? (
                <select {...common}>
                    <option value="">Choose one</option>
                    {options.map((o) => (
                        <option key={o} value={o}>
                            {o}
                        </option>
                    ))}
                </select>
            ) : multiline ? (
                <textarea {...common} rows={4} placeholder={placeholder} />
            ) : (
                <input {...common} type={type} placeholder={placeholder} autoComplete={autoComplete} />
            )}
        </div>
    );
};

const fieldLabels: Record<string, string> = {
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    company: 'Company',
    service: 'Service',
    device: 'Brand and model',
    issue: 'Issue',
    date: 'Preferred date',
    time: 'Preferred time',
    projectType: 'Project type',
    budget: 'Budget',
    timeline: 'Timeline',
    details: 'Details',
};

const buildMessage = (service: ServiceConfig, fields: Fields) => {
    const lines = Object.entries(fields)
        .filter(([, v]) => v.trim())
        .map(([k, v]) => `${fieldLabels[k] ?? k}: ${v.trim()}`);
    return [`New ${service.name.toLowerCase()} request (${service.path})`, '', ...lines].join('\n');
};

const titles: Record<RequestKind, string> = {
    repair: 'Book a repair',
    project: 'Tell us about your project',
    business: 'Tell us what you need',
};

interface Props {
    service: ServiceConfig;
    open: boolean;
    onClose: () => void;
    /** Pre-selects an offering, e.g. when opened from "Laptops". */
    initialService?: string;
}

const ServiceRequestDialog: React.FC<Props> = ({ service, open, onClose, initialService }) => {
    const [fields, setFields] = useState<Fields>({});
    const [status, setStatus] = useState<Status>('idle');

    useEffect(() => {
        if (open) {
            setStatus('idle');
            setFields((f) => ({ ...f, service: initialService ?? f.service ?? '' }));
        }
    }, [open, initialService]);

    const set = (name: string, value: string) => setFields((f) => ({ ...f, [name]: value }));
    const offeringNames = service.offerings.map((o) => o.title);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        const ok = await sendTelegramMessage(buildMessage(service, fields));
        if (ok) {
            setStatus('success');
            setFields({});
        } else {
            setStatus('error');
        }
    };

    const p = { fields, onChange: set };

    return (
        <Dialog open={open} onClose={status === 'submitting' ? () => undefined : onClose} className="relative z-[60]">
            <div className="fixed inset-0 bg-black/70" aria-hidden="true" />
            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-end justify-center p-0 sm:items-center sm:p-4">
                    <DialogPanel className="w-full max-w-xl rounded-t-2xl border border-white/10 bg-slate-900 shadow-2xl sm:rounded-2xl">
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
                            <div>
                                <DialogTitle className="text-lg font-semibold text-white">
                                    {status === 'success' ? 'Request sent' : titles[service.request]}
                                </DialogTitle>
                                <p className="mt-1 text-sm text-slate-400">{service.name}</p>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close"
                                className="-m-2 rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {status === 'success' ? (
                            <div className="px-6 py-10 text-center">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
                                    <Check className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <p className="mx-auto mt-4 max-w-sm text-slate-300">
                                    Thanks, we've got your request and will get back to you. For anything urgent, call{' '}
                                    <a href={CONTACT_PHONE_HREF} className="text-white underline underline-offset-4">
                                        {CONTACT_PHONE}
                                    </a>
                                    .
                                </p>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="mt-8 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-200"
                                >
                                    Done
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="px-6 py-6">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="Name" name="name" required autoComplete="name" className="sm:col-span-2" {...p} />
                                    <Field label="Email" name="email" type="email" required autoComplete="email" {...p} />
                                    <Field label="Phone" name="phone" type="tel" required autoComplete="tel" {...p} />

                                    {service.request === 'repair' && (
                                        <>
                                            <Field label="Device type" name="service" required options={[...offeringNames, 'Other']} {...p} />
                                            <Field label="Brand and model" name="device" required placeholder="e.g. iPhone 13" {...p} />
                                            <Field
                                                label="What's wrong?"
                                                name="issue"
                                                required
                                                multiline
                                                placeholder="e.g. Cracked screen, touch still works"
                                                className="sm:col-span-2"
                                                {...p}
                                            />
                                            <Field label="Preferred date" name="date" type="date" {...p} />
                                            <Field label="Preferred time" name="time" options={timeWindows} {...p} />
                                        </>
                                    )}

                                    {service.request === 'project' && (
                                        <>
                                            <Field label="Company" name="company" autoComplete="organization" className="sm:col-span-2" {...p} />
                                            <Field label="Project type" name="service" required options={offeringNames} {...p} />
                                            <Field label="Budget" name="budget" options={budgets} {...p} />
                                            <Field label="Timeline" name="timeline" options={timelines} className="sm:col-span-2" {...p} />
                                            <Field
                                                label="What do you want to build?"
                                                name="details"
                                                required
                                                multiline
                                                placeholder="Who it's for, what it should do, any links or examples"
                                                className="sm:col-span-2"
                                                {...p}
                                            />
                                        </>
                                    )}

                                    {service.request === 'business' && (
                                        <>
                                            <Field label="Company" name="company" autoComplete="organization" {...p} />
                                            <Field label="Service" name="service" required options={offeringNames} {...p} />
                                            <Field
                                                label="How can we help?"
                                                name="details"
                                                required
                                                multiline
                                                placeholder="What's happening, how many people or devices are affected"
                                                className="sm:col-span-2"
                                                {...p}
                                            />
                                        </>
                                    )}
                                </div>

                                {status === 'error' && (
                                    <p role="alert" className="mt-5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                                        We couldn't send your request. Please try again, or call{' '}
                                        <a href={CONTACT_PHONE_HREF} className="font-medium text-white underline underline-offset-4">
                                            {CONTACT_PHONE}
                                        </a>
                                        .
                                    </p>
                                )}

                                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        disabled={status === 'submitting'}
                                        className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white disabled:opacity-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-70"
                                    >
                                        {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                                        {status === 'submitting' ? 'Sending' : 'Send request'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default ServiceRequestDialog;
