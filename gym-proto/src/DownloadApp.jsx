import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { downloadAppData } from './data';

gsap.registerPlugin(ScrollTrigger);

export default function DownloadApp() {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useGSAP(() => {
        gsap.from(contentRef.current.children, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
                toggleActions: 'play none none none',
            },
        });
    }, { scope: sectionRef });

    return (
        <section
            id="download-app"
            ref={sectionRef}
            className="relative w-full bg-black text-white font-sans py-28 md:py-36 px-6 md:px-12 border-t border-white/10 overflow-hidden"
        >
            <div
                ref={contentRef}
                className="w-full max-w-7xl mx-auto flex flex-col items-start md:items-center md:text-center gap-6"
            >
                <span className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-white/50 will-change-transform">
                    {downloadAppData.tagline}
                </span>

                <h2 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.95] will-change-transform">
                    {downloadAppData.heading}
                </h2>

                <p className="text-white/70 text-base md:text-xl font-light max-w-xl leading-relaxed will-change-transform">
                    {downloadAppData.description}
                </p>

                <div className="pt-4 will-change-transform">
                    <a
                        href={downloadAppData.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-hover
                        className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth="2.5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                            />
                        </svg>
                        {downloadAppData.buttonText}
                    </a>
                </div>
            </div>
        </section>
    );
}
