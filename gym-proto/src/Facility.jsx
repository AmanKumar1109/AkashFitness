import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { facilitiesData } from "./data";

gsap.registerPlugin(ScrollTrigger);

export default function Facility() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useGSAP(
        () => {
            const cards = cardsRef.current.filter(Boolean);
            if (!cards.length) return;

            const isMobile = window.innerWidth < 768;

            cards.forEach((card, index) => {
                gsap.set(card, {
                    zIndex: index + 1,
                    yPercent: index === 0 ? 0 : 100,
                    scale: 1,
                    rotationZ: 0,
                    y: 0,
                    transformOrigin: "center center",
                    force3D: true,
                });
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });

            cards.forEach((card, index) => {
                if (index === cards.length - 1) return;

                const nextCard = cards[index + 1];

                tl.to(
                    card,
                    {
                        scale: isMobile ? 0.9 : 0.78,
                        rotationZ: index % 2 === 0 ? -2 : 2,
                        y: isMobile ? -20 : -36,
                        duration: 1,
                        ease: "none",
                        force3D: true,
                    },
                    index
                );

                tl.to(
                    nextCard,
                    {
                        yPercent: 0,
                        duration: 1,
                        ease: "none",
                        force3D: true,
                    },
                    index
                );
            });
        },
        { scope: containerRef }
    );

    return (
        <section
            id="programs"
            ref={containerRef}
            className="relative w-full bg-black"
            style={{ height: `${facilitiesData.length * 100}vh` }}
        >
            <div className="sticky top-0 w-full h-[100svh] overflow-hidden bg-black">
                {facilitiesData.map((facility, index) => (
                    <div
                        key={facility.id}
                        ref={(el) => (cardsRef.current[index] = el)}
                        className="absolute inset-0 flex items-center justify-center p-3 sm:p-4 md:p-8 will-change-transform"
                        style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                        }}
                    >
                        <div className="relative w-full h-full rounded-2xl md:rounded-[32px] overflow-hidden bg-zinc-900 border border-white/10">
                            <img
                                src={facility.img}
                                alt={facility.title}
                                decoding="async"
                                loading="eager"
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

                            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-16 lg:p-24 text-white">
                                <span className="text-xs sm:text-sm md:text-lg tracking-[0.3em] text-white/50 mb-3 md:mb-4">
                                    [{facility.id}]
                                </span>

                                <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none tracking-tight uppercase break-words">
                                    {facility.title}
                                </h2>

                                <div className="mt-6 md:mt-8 max-w-2xl border-l border-white/30 pl-4 md:pl-6">
                                    <p className="text-sm sm:text-base md:text-xl text-white/80">
                                        {facility.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
