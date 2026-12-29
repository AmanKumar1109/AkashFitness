import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import JoinModal from './JoinModal';
import { navData } from './data'; // Adjust the import path if necessary

function Nav({ loaderFinished }) {
    const navRef = useRef(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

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

    return (
        <>
            <nav
                ref={navRef}
                className="fixed top-0 left-0 w-full z-50 flex items-center justify-between gap-2 px-4 py-4 sm:px-6 sm:py-6 md:px-12 text-white mix-blend-difference will-change-transform"
            >
                {/* Brand Logo */}
                <a href="#" className="flex items-center gap-1.5 sm:gap-2 text-base sm:text-xl md:text-2xl tracking-normal shrink-0">
                    {/* Abstract geometric icon */}
                    <svg className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d={navData.brand.logoPath} />
                    </svg>
                    <span className="whitespace-nowrap">{navData.brand.name}</span>
                </a>

                {/* Nav Links */}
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

                {/* Top Right CTAs */}
                <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                    <a
                        href="#download-app"
                        data-hover
                        className="inline-flex items-center border border-white/40 text-white px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-sm font-medium hover:bg-white hover:text-black transition-colors whitespace-nowrap"
                    >
                        {navData.downloadCtaText}
                    </a>
                    <button
                        data-hover
                        onClick={() => setIsFormOpen(true)}
                        className="bg-white text-black px-3 py-1.5 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap"
                    >
                        {navData.ctaText}
                    </button>
                </div>
            </nav>
            <JoinModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </>
    );
}

export default Nav;