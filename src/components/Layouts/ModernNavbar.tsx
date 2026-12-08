import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
    Dialog,
    DialogPanel,
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Popover,
    PopoverButton,
    PopoverGroup,
    PopoverPanel,
} from '@headlessui/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import ContactModal from './ContactModal';
import { services } from '../../data/services';
import { TRADEHUT_STORE_URL, displayHost } from '../../data/products';

/**
 * Site header. Built on Headless UI (Popover for flyouts, Dialog for the mobile
 * menu, Disclosure for its sections) so focus handling, Escape, outside-click
 * and ARIA come from the library rather than hand-rolled state.
 */

interface MenuLink {
    name: string;
    description: string;
    href: string;
    external?: boolean;
}

const serviceLinks: MenuLink[] = services.map((s) => ({ name: s.name, description: s.short, href: s.path }));


const menus = [
    { name: 'Services', links: serviceLinks },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'}`;

const MenuItemLink: React.FC<{ link: MenuLink; onNavigate?: () => void; className: string; children: React.ReactNode }> = ({
    link,
    onNavigate,
    className,
    children,
}) =>
    link.external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate}>
            {children}
        </a>
    ) : (
        <Link to={link.href} className={className} onClick={onNavigate}>
            {children}
        </Link>
    );

const ModernNavbar: React.FC = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);

    const openContact = () => {
        setMobileOpen(false);
        setContactOpen(true);
    };

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
                <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
                    <Link to="/" className="-m-1.5 shrink-0 p-1.5">
                        <span className="sr-only">TradeHut home</span>
                        <img src="/assets/images/hero/tradehutfullText.png" alt="" className="hidden h-7 w-auto lg:block" />
                        <img src="/assets/images/hero/tradehut logo.png" alt="" className="h-8 w-auto lg:hidden" />
                    </Link>

                    <PopoverGroup className="hidden items-center gap-8 lg:flex">
                        <NavLink to="/" end className={navLinkClass}>
                            Home
                        </NavLink>
                        <NavLink to="/aboutUs" className={navLinkClass}>
                            About
                        </NavLink>

                        {menus.map((menu) => (
                            <Popover key={menu.name} className="relative">
                                <PopoverButton className="group flex items-center gap-1 text-sm font-medium text-slate-300 rounded transition-colors hover:text-white focus-visible:outline-none data-[open]:text-white data-[focus]:text-white data-[focus]:outline data-[focus]:outline-2 data-[focus]:outline-offset-4 data-[focus]:outline-brand-light">
                                    {menu.name}
                                    <ChevronDown className="h-4 w-4 text-slate-500 transition-transform group-data-[open]:rotate-180" aria-hidden="true" />
                                </PopoverButton>
                                <PopoverPanel
                                    transition
                                    anchor={{ to: 'bottom start', gap: 16 }}
                                    className="z-50 w-80 rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-black/40 transition duration-150 ease-out data-[closed]:-translate-y-1 data-[closed]:opacity-0"
                                >
                                    {({ close }) => (
                                        <>
                                            {menu.links.map((link) => (
                                                <MenuItemLink
                                                    key={link.href}
                                                    link={link}
                                                    onNavigate={() => close()}
                                                    className="group flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/5 focus:bg-white/5 focus:outline-none"
                                                >
                                                    <span>
                                                        <span className="block text-sm font-medium text-white">{link.name}</span>
                                                        <span className="mt-0.5 block text-sm text-slate-400">{link.description}</span>
                                                    </span>
                                                    {link.external && (
                                                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 group-hover:text-white" aria-label="Opens in a new tab" />
                                                    )}
                                                </MenuItemLink>
                                            ))}
                                        </>
                                    )}
                                </PopoverPanel>
                            </Popover>
                        ))}

                        <a href={TRADEHUT_STORE_URL} className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
                            Products
                        </a>
                    </PopoverGroup>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={openContact}
                            className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:block"
                        >
                            Get in touch
                        </button>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            className="-m-2 rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white lg:hidden"
                        >
                            <span className="sr-only">Open menu</span>
                            <Menu className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>
                </nav>

                <Dialog open={mobileOpen} onClose={setMobileOpen} className="lg:hidden">
                    <div className="fixed inset-0 z-50 bg-black/60" aria-hidden="true" />
                    <DialogPanel className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-slate-950 px-6 pb-6">
                        <div className="flex h-16 items-center justify-between">
                            <Link to="/" onClick={() => setMobileOpen(false)} className="-m-1.5 p-1.5">
                                <span className="sr-only">TradeHut home</span>
                                <img src="/assets/images/hero/tradehut logo.png" alt="" className="h-8 w-auto" />
                            </Link>
                            <button type="button" onClick={() => setMobileOpen(false)} className="-m-2 rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white">
                                <span className="sr-only">Close menu</span>
                                <X className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="mt-4 flex-1 divide-y divide-white/10">
                            <div className="space-y-1 py-4">
                                <Link to="/" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-white/5">
                                    Home
                                </Link>
                                <Link to="/aboutUs" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-white/5">
                                    About
                                </Link>
                            </div>
                            {menus.map((menu) => (
                                <Disclosure key={menu.name} as="div" className="py-4">
                                    <DisclosureButton className="group flex w-full items-center justify-between rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-white/5 focus-visible:outline-none data-[focus]:outline data-[focus]:outline-2 data-[focus]:outline-brand-light">
                                        {menu.name}
                                        <ChevronDown className="h-5 w-5 text-slate-500 transition-transform group-data-[open]:rotate-180" aria-hidden="true" />
                                    </DisclosureButton>
                                    <DisclosurePanel className="mt-1 space-y-1">
                                        {menu.links.map((link) => (
                                            <MenuItemLink
                                                key={link.href}
                                                link={link}
                                                onNavigate={() => setMobileOpen(false)}
                                                className="flex items-center justify-between rounded-lg py-2 pl-6 pr-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                                            >
                                                {link.name}
                                                {link.external && <span className="text-xs text-slate-500">{displayHost(link.href)}</span>}
                                            </MenuItemLink>
                                        ))}
                            <div className="py-4">
                                <a href={TRADEHUT_STORE_URL} className="block rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-white/5">
                                    Products
                                </a>
                            </div>
                                    </DisclosurePanel>
                                </Disclosure>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={openContact}
                            className="mt-6 w-full rounded-lg bg-brand px-4 py-3 text-sm font-medium text-white hover:bg-brand-hover"
                        >
                            Get in touch
                        </button>
                    </DialogPanel>
                </Dialog>
            </header>

            <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
        </>
    );
};

export default ModernNavbar;
