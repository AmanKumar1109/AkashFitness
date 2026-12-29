import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { navData } from './data';

// Module-level flag prevents replaying during internal navigation or re-renders
let hasPreloaderPlayed = false;

const BRAND_TEXT = 'AKASH FITNESS';

export default function PageLoader({
    targetSelector = '#hero-reveal-frame',
    onRevealStart,
    onComplete,
}) {
    const [shouldRender, setShouldRender] = useState(!hasPreloaderPlayed);
    const containerRef = useRef(null);
    const backdropRef = useRef(null);
    const brandGroupRef = useRef(null);
    const logoRef = useRef(null);
    const lettersRef = useRef([]);
    const frameBorderRef = useRef(null);

    useLayoutEffect(() => {
        if (hasPreloaderPlayed) {
            if (onRevealStart) onRevealStart();
            if (onComplete) onComplete();
            return;
        }

        const targetEl = document.querySelector(targetSelector);
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            hasPreloaderPlayed = true;
            if (targetEl) {
                gsap.set(targetEl, {
                    '--reveal-y': '0%',
                    '--reveal-x': '0%',
                    clearProps: 'clipPath',
                });
            }
            if (onRevealStart) onRevealStart();
            gsap.to(containerRef.current, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.out',
                onComplete: () => {
                    setShouldRender(false);
                    if (onComplete) onComplete();
                },
            });
            return;
        }

        const finishSafely = () => {
            hasPreloaderPlayed = true;
            if (targetEl) {
                gsap.set(targetEl, {
                    '--reveal-y': '0%',
                    '--reveal-x': '0%',
                    clearProps: 'clipPath',
                });
            }
            setShouldRender(false);
            if (onComplete) onComplete();
        };

        let revealTriggered = false;
        const triggerReveal = () => {
            if (!revealTriggered) {
                revealTriggered = true;
                if (onRevealStart) onRevealStart();
            }
        };

        const mm = gsap.matchMedia();
        let masterTl;

        mm.add(
            {
                isDesktop: '(min-width: 768px)',
                isMobile: '(max-width: 767px)',
            },
            (context) => {
                if (hasPreloaderPlayed) return;
                const { isMobile } = context.conditions;

                // ~12-16% central rectangular window using CSS custom properties
                // (avoids browser CSSOM shorthand normalization of inset(43% 43% 43% 43%) -> inset(43%))
                const initialY = isMobile ? '42%' : '43%';
                const initialX = isMobile ? '38%' : '43%';
                const initialFrameWidth = isMobile ? '24vw' : '14vw';
                const initialFrameHeight = isMobile ? '16svh' : '14svh';

                // Initial states (prevent FOUC)
                gsap.set(logoRef.current, { opacity: 0, scale: 0.85, force3D: true });
                gsap.set(lettersRef.current, { yPercent: 115, opacity: 0, force3D: true });
                gsap.set(frameBorderRef.current, {
                    width: initialFrameWidth,
                    height: initialFrameHeight,
                    opacity: 0,
                    force3D: true,
                });

                if (targetEl) {
                    gsap.set(targetEl, {
                        '--reveal-y': initialY,
                        '--reveal-x': initialX,
                        clipPath: 'inset(var(--reveal-y) var(--reveal-x))',
                    });
                }

                masterTl = gsap.timeline({
                    onComplete: finishSafely,
                });

                // PHASE 1: BRAND INTRO
                masterTl
                    .to(logoRef.current, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.7,
                        ease: 'power3.out',
                    })
                    .to(
                        lettersRef.current,
                        {
                            yPercent: 0,
                            opacity: 1,
                            duration: 0.8,
                            stagger: 0.035,
                            ease: 'power3.out',
                        },
                        '-=0.3'
                    )
                    // Short brand hold (~0.4s)
                    .to({}, { duration: 0.4 })

                    // PHASE 2: TRANSITION TO SMALL CENTRAL FRAME
                    .to(brandGroupRef.current, {
                        opacity: 0,
                        scale: 0.96,
                        y: -10,
                        duration: 0.45,
                        ease: 'power2.in',
                    })
                    .to(
                        backdropRef.current,
                        {
                            opacity: 0,
                            duration: 0.4,
                            ease: 'power2.out',
                        },
                        '-=0.1'
                    )
                    .to(
                        frameBorderRef.current,
                        {
                            opacity: 1,
                            duration: 0.3,
                            ease: 'power2.out',
                        },
                        '<'
                    )
                    // Brief pause on the small central window
                    .to({}, { duration: 0.2 })

                    // PHASE 3: EXPANDING FRAME REVEAL
                    .addLabel('expandStart')
                    .to(
                        targetEl,
                        {
                            '--reveal-y': '0%',
                            '--reveal-x': '0%',
                            duration: 1.75,
                            ease: 'power3.inOut',
                        },
                        'expandStart'
                    )
                    .to(
                        frameBorderRef.current,
                        {
                            width: '100vw',
                            height: '100svh',
                            duration: 1.75,
                            ease: 'power3.inOut',
                        },
                        'expandStart'
                    )
                    .to(
                        frameBorderRef.current,
                        {
                            opacity: 0,
                            duration: 0.4,
                            ease: 'power2.out',
                        },
                        'expandStart+=1.35'
                    )
                    // PHASE 4: SYNCHRONIZED HERO & NAV ENTRANCE
                    .call(triggerReveal, null, 'expandStart+=0.65');
            }
        );

        // Failsafe: ensure page never stays locked if animation is interrupted
        const failsafeTimer = setTimeout(() => {
            if (!hasPreloaderPlayed) {
                triggerReveal();
                finishSafely();
            }
        }, 7000);

        return () => {
            clearTimeout(failsafeTimer);
            mm.revert();
            if (masterTl) masterTl.kill();
        };
    }, []);

    if (!shouldRender) return null;

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="fixed inset-0 z-[999] pointer-events-auto font-sans overflow-hidden flex items-center justify-center"
        >
            {/* Full-screen black backdrop for brand intro */}
            <div
                ref={backdropRef}
                className="absolute inset-0 bg-black will-change-[opacity]"
            />

            {/* Phase 1: Brand Identity (Logo + Letter-by-Letter AKASH FITNESS) */}
            <div
                ref={brandGroupRef}
                className="relative z-10 flex flex-col items-center justify-center gap-5 px-6 text-white select-none will-change-transform"
            >
                <svg
                    ref={logoRef}
                    className="w-12 h-12 md:w-14 md:h-14 fill-current will-change-transform"
                    viewBox="0 0 24 24"
                >
                    <path d={navData.brand.logoPath} />
                </svg>

                <div className="overflow-hidden py-1">
                    <h1 className="flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.25em] uppercase">
                        {BRAND_TEXT.split('').map((char, index) => (
                            <span
                                key={index}
                                ref={(el) => (lettersRef.current[index] = el)}
                                className="inline-block will-change-transform"
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        ))}
                    </h1>
                </div>
            </div>

            {/* Phase 2 & 3: Crisp Central Window Border */}
            <div
                ref={frameBorderRef}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/25 pointer-events-none opacity-0 will-change-[width,height,opacity]"
            />
        </div>
    );
}
