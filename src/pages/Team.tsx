import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Github, Mail } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * Only real people go on this page. Add a member here once they've agreed to be
 * listed, with their real photo and links.
 */
const team = [
    {
        name: 'Ellis Ayikwei',
        role: 'Founder and lead engineer',
        bio: 'Founded TradeHut and builds its software, including ScrubiMail and the TradeHut Store.',
        image: '/assets/images/team/ellis.jpg',
        links: [
            { label: 'GitHub', href: 'https://github.com/Ellis-Ayikwei', icon: Github },
            { label: 'Email', href: 'mailto:info@tradehut.com', icon: Mail },
        ],
    },
];

const Team: React.FC = () => {
    usePageMeta({ title: 'Team | TradeHut', description: 'The people behind TradeHut.', path: '/team' });

    return (
        <main className="min-h-screen bg-slate-950">
            <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Home
                </Link>

                <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Team</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">The people behind TradeHut.</p>

                <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((member) => (
                        <li key={member.name}>
                            <img
                                src={member.image}
                                alt={`${member.name}, ${member.role}`}
                                className="aspect-[4/5] w-full rounded-xl object-cover"
                                loading="lazy"
                            />
                            <h2 className="mt-5 text-lg font-semibold text-white">{member.name}</h2>
                            <p className="text-sm text-brand-light">{member.role}</p>
                            <p className="mt-3 text-sm leading-relaxed text-slate-400">{member.bio}</p>
                            <div className="mt-4 flex gap-3">
                                {member.links.map(({ label, href, icon: Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target={href.startsWith('http') ? '_blank' : undefined}
                                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                                    >
                                        <span className="sr-only">{`${member.name} on ${label}`}</span>
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </a>
                                ))}
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 p-8 sm:flex-row sm:items-center sm:p-10">
                    <div>
                        <h2 className="text-xl font-semibold text-white">Want to work with us?</h2>
                        <p className="mt-2 text-slate-400">We list open roles on the careers page.</p>
                    </div>
                    <Link
                        to="/careers"
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5"
                    >
                        Careers
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default Team;
