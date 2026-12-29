import React, { useEffect, useLayoutEffect, useRef } from 'react';
import LogoCloud from './LogoCloud';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroData } from './data';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function Hero({ revealStarted, loaderFinished }) {
    // 1. Added new refs for the section and the parallax image
    const sectionRef = useRef(null);
    const bgRef = useRef(null);
    const parallaxRef = useRef(null);
    const logoWrapperRef = useRef(null);
    const textLeftRef = useRef(null);
    const textRightRef = useRef(null);
    const subtextParagraphRef = useRef(null);
    const ctaRef = useRef(null);

    useLayoutEffect(() => {
        gsap.set(bgRef.current, { scale: 1.25, force3D: true });
        gsap.set(logoWrapperRef.current, { yPercent: 60, opacity: 0, force3D: true });
        gsap.set([textLeftRef.current, textRightRef.current], { yPercent: 115, force3D: true });
        gsap.set(subtextParagraphRef.current, { y: 24, opacity: 0, force3D: true });
        gsap.set(ctaRef.current, { y: 20, opacity: 0, force3D: true });
    }, []);

    // 2. The Main Timeline + Parallax (Synchronized with Expanding Frame)
    useEffect(() => {
        if (!revealStarted) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Wrap in GSAP context for easy React cleanup
        let ctx = gsap.context(() => {
            if (prefersReducedMotion) {
                gsap.set([bgRef.current], { scale: 1 });
                gsap.set([textLeftRef.current, textRightRef.current], { yPercent: 0 });
                gsap.set([subtextParagraphRef.current, ctaRef.current, logoWrapperRef.current], {
                    y: 0,
                    yPercent: 0,
                    opacity: 1,
                });
                return;
            }

            // --- INTRO ANIMATION ---
            const tl = gsap.timeline();

            tl.to(
                bgRef.current,
                { scale: 1, duration: 1.9, ease: 'power3.out' },
                0
            )
                .to(
                    textLeftRef.current,
                    { yPercent: 0, duration: 0.95, ease: 'power4.out' },
                    0.15
                )
                .to(
                    textRightRef.current,
                    { yPercent: 0, duration: 0.95, ease: 'power4.out' },
                    0.28
                )
                .to(
                    subtextParagraphRef.current,
                    { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
                    0.45
                )
                .to(
                    ctaRef.current,
                    { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
                    0.58
                )
                .to(
                    logoWrapperRef.current,
                    { yPercent: 0, opacity: 1, duration: 1.0, ease: 'expo.out' },
                    0.5
                );

            // --- PARALLAX SCROLL ANIMATION ---
            gsap.to(parallaxRef.current, {
                yPercent: 25, // Pushes the image down slightly as you scroll up
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true, // Ties the animation strictly to the scrollbar
                }
            });
        });

        // Cleanup both the timeline and ScrollTrigger on unmount
        return () => ctx.revert();
    }, [revealStarted]);

    return (
        <main className="bg-black min-h-screen w-full overflow-hidden">
            {/* Target container for PageLoader's expanding central frame reveal */}
            <section
                id="hero-reveal-frame"
                ref={sectionRef}
                className="relative h-[100svh] w-full overflow-hidden bg-black"
                style={loaderFinished ? undefined : { clipPath: 'inset(var(--reveal-y, 43%) var(--reveal-x, 43%))' }}
            >

                {/* Intro Scale Container */}
                <div ref={bgRef} className="absolute inset-0 w-full h-full will-change-transform">
                    {/* Parallax Image Container 
                        - Made it 120% height and pulled it up by 10% (-top-[10%]) 
                        - This gives it room to scroll without clipping 
                    */}
                    <div
                        ref={parallaxRef}
                        className="absolute w-full h-[120%] -top-[10%] bg-cover bg-center bg-no-repeat will-change-transform"
                        style={{
                            backgroundImage: `url('${heroData.backgroundImage}')`,
                        }}
                    />
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-black from-20% to-transparent to-100%" />

                <div className="relative z-10 flex flex-col justify-center h-full pt-16 pb-24 sm:py-12 px-5 sm:px-6 md:px-12">
                    <h1 className="text-white text-[13vw] sm:text-6xl md:text-8xl lg:text-[110px] font-semibold leading-[0.95] tracking-tight max-w-5xl flex flex-col">
                        <span className="block overflow-hidden">
                            <span ref={textLeftRef} className="inline-block pr-4 will-change-transform">{heroData.heading.line1}</span>
                        </span>
                        <span className="block overflow-hidden">
                            <span ref={textRightRef} className="inline-block will-change-transform">{heroData.heading.line2}</span>
                        </span>
                    </h1>

                    <div className="mt-6 sm:mt-8 flex flex-col gap-5 sm:gap-6">
                        <div
                            ref={subtextParagraphRef}
                            className="max-w-md border-b border-white/30 pb-5 sm:pb-6 will-change-transform"
                        >
                            <p className="text-white/80 text-base sm:text-lg md:text-xl font-light tracking-wider">
                                {heroData.subtext}
                            </p>
                        </div>

                        <a
                            href="#programs"
                            ref={ctaRef}
                            data-hover
                            className="bg-white text-black w-max px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors will-change-transform"
                        >
                            {heroData.ctaText}
                        </a>
                    </div>
                </div>

                <div ref={logoWrapperRef} className="relative z-20 will-change-transform">
                    <LogoCloud />
                </div>
            </section>
        </main>
    );
}

export default Hero;