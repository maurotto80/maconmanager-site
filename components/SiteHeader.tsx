'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { platformUrl } from '@/config/site';

const links = [
    { href: '/calendar-wizard', label: 'Calendar Wizard' },
    { href: '/gestione-fasi', label: 'Fasi' },
    { href: '/tabelloni-automatici', label: 'Tabelloni' },
    { href: '/funzionalita', label: 'Funzionalit\u00e0' },
    { href: '/soluzioni', label: 'Soluzioni' },
    { href: '/app-mobile', label: 'App mobile' },
    { href: '/contatti', label: 'Contatti' },
];

export default function SiteHeader() {
    const drawer = useRef<HTMLDialogElement>(null);

    const closeMenu = () => drawer.current?.close();

    useEffect(() => {
        const media = window.matchMedia('(max-width: 950px)');

        const handleResize = () => {
            if (!media.matches) {
                drawer.current?.close();
            }
        };

        media.addEventListener('change', handleResize);

        return () => {
            media.removeEventListener('change', handleResize);
            drawer.current?.close();
        };
    }, []);

    return (
        <header className="mm-header">
            <a className="mm-brand" href="/">
                <Image
                    src="/logo1.png"
                    alt=""
                    width={40}
                    height={40}
                />
                <strong>Macon<span>Manager</span></strong>
            </a>

            <nav
                className="mm-desktop-nav"
                aria-label="Navigazione principale"
            >
                {links.map(link => (
                    <a key={link.href} href={link.href}>
                        {link.label}
                    </a>
                ))}
            </nav>

            <a
                href={platformUrl}
                className="mm-button mm-desktop-access"
            >
                Accedi <span aria-hidden="true">&rarr;</span>
            </a>

            <button
                type="button"
                className="mm-mobile-toggle"
                aria-label="Apri menu"
                aria-haspopup="dialog"
                aria-controls="mm-mobile-drawer"
                onClick={() => drawer.current?.showModal()}
            >
                <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <path d="M3 5h18M3 12h18M3 19h18" />
                </svg>
            </button>

            <dialog
                ref={drawer}
                id="mm-mobile-drawer"
                className="mm-mobile-drawer"
                aria-labelledby="mm-drawer-title"
                onClick={event => {
                    if (event.target === event.currentTarget) {
                        closeMenu();
                    }
                }}
            >
                <div className="mm-drawer-content">
                    <div className="mm-drawer-top">
                        <a
                            className="mm-brand"
                            href="/"
                            onClick={closeMenu}
                        >
                            <Image
                                src="/logo1.png"
                                alt=""
                                width={40}
                                height={40}
                            />
                            <strong>Macon<span>Manager</span></strong>
                        </a>

                        <button
                            type="button"
                            className="mm-drawer-close"
                            aria-label="Chiudi menu"
                            onClick={closeMenu}
                        >
                            <svg
                                width="26"
                                height="26"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M5 5l14 14M19 5L5 19" />
                            </svg>
                        </button>
                    </div>

                    <p
                        id="mm-drawer-title"
                        className="mm-drawer-label"
                    >
                        NAVIGAZIONE
                    </p>

                    <nav
                        className="mm-drawer-links"
                        aria-label="Navigazione mobile"
                    >
                        <a href="/" onClick={closeMenu}>
                            Home <span>&rsaquo;</span>
                        </a>

                        {links.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                            >
                                {link.label}
                                <span>&rsaquo;</span>
                            </a>
                        ))}
                    </nav>

                    <div className="mm-drawer-actions">
                        <a
                            className="mm-button"
                            href="/demo"
                            onClick={closeMenu}
                        >
                            Richiedi una demo
                        </a>

                        <a
                            className="mm-button secondary"
                            href={platformUrl}
                            onClick={closeMenu}
                        >
                            Accedi alla piattaforma
                        </a>
                    </div>

                    <p className="mm-drawer-footer">
                        Lo sport, organizzato meglio.
                    </p>
                </div>
            </dialog>
        </header>
    );
}