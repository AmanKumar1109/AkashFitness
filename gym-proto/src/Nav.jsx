import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import JoinModal from './JoinModal';
import { downloadAppData, navData } from './data';

function Nav({ loaderFinished, onAdminLoginClick }) {
    const navRef = useRef(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // 1. Initial State: useLayoutEffect runs before paint with no React style-prop clobbering
    useLayoutEffect(() => {
        gsap.set(navRef.current, { yPercent: -100, opacity: 0, force3D: true });
    }, []);

    // 2. The Reveal Animation (only after the expanding hero frame reaches full viewport)
    useEffect(() => {
        if (!loaderFinished) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        gsap.to(navRef.current, {
            yPercent: 0,
            opacity: 1,
            duration: prefersReducedMotion ? 0.3 : 0.9,
            ease: 'expo.out',
            force3D: true,
        });
    }, [loaderFinished]);

    const handleAdminClick = () => {
        setIsMobileMenuOpen(false);
        if (onAdminLoginClick) {
            onAdminLoginClick();
        }
    };

    return (
        <>
            <nav
                ref={navRef}
                className="fixed top-0 left-0 w-full z-50 flex items-center justify-between gap-2 px-4 py-4 sm:px-6 sm:py-6 md:px-12 text-white mix-blend-difference will-change-transform"
            >
                {/* Brand Logo */}
                <a href="#" className="flex items-center gap-1.5 sm:gap-2 text-base sm:text-xl md:text-2xl tracking-normal shrink-0">
                    <svg className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d={navData.brand.logoPath} />
                    </svg>
                    <span className="whitespace-nowrap">{navData.brand.name}</span>
                </a>

                {/* Desktop Nav Links */}
                <div className="hidden lg:flex items-center gap-8 text-sm font-light">
                    {navData.links.map((link) => (
                        <a
                            key={link.id}
                            href={link.href}
                            className="hover:text-gray-300 transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTAs */}
                <div className="hidden sm:flex items-center gap-3 shrink-0">
                    <a
                        href={downloadAppData.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-hover
                        className="inline-flex items-center border border-white/40 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-colors whitespace-nowrap"
                    >
                        {navData.downloadCtaText}
                    </a>
                    <button
                        type="button"
                        data-hover
                        onClick={handleAdminClick}
                        className="inline-flex items-center gap-1.5 border border-white/30 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-colors whitespace-nowrap"
                    >
                        Admin Login
                    </button>
                    <button
                        data-hover
                        onClick={() => setIsFormOpen(true)}
                        className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap"
                    >
                        {navData.ctaText}
                    </button>
                </div>

                {/* Mobile Options Icon Button */}
                <button
                    type="button"
                    aria-label={isMobileMenuOpen ? 'Close options menu' : 'Open options menu'}
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition-colors shrink-0"
                >
                    {isMobileMenuOpen ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Options Overlay */}
            {isMobileMenuOpen && (
                <div className="sm:hidden fixed inset-0 z-40 bg-black/75 backdrop-blur-md flex flex-col justify-start pt-20 px-5 pb-8">
                    <div className="w-full rounded-3xl bg-neutral-950/95 border border-white/15 p-5 text-white shadow-2xl space-y-4">
                        <div className="flex flex-col space-y-1 border-b border-white/10 pb-3">
                            {navData.links.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="py-2.5 px-2 text-base font-light text-white/90 hover:text-white transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        <div className="flex flex-col gap-2.5 pt-1">
                            <a
                                href={downloadAppData.downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="w-full inline-flex items-center justify-center border border-white/30 text-white px-4 py-3 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-colors"
                            >
                                {navData.downloadCtaText}
                            </a>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsFormOpen(true);
                                }}
                                className="w-full bg-white text-black px-5 py-3 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
                            >
                                {navData.ctaText}
                            </button>

                            <button
                                type="button"
                                onClick={handleAdminClick}
                                className="w-full inline-flex items-center justify-center gap-2 border border-white/25 bg-white/10 text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-white/20 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                </svg>
                                Admin Login
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <JoinModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </>
    );
}

export default Nav;
