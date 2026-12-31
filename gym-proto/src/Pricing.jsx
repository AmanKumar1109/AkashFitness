import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { pricingData } from './data'; // Adjust the import path if necessary

gsap.registerPlugin(ScrollTrigger);

const PricingCard = ({ tier }) => {
    const cardRef = useRef(null);
    const colorBgRef = useRef(null);
    const contentRef = useRef(null);
    const overlayRef = useRef(null);
    const dividerRef = useRef(null);

    const { contextSafe } = useGSAP({ scope: cardRef });

    const handleMouseEnter = contextSafe(() => {
        // 1. Layout Shift
        gsap.to(cardRef.current, { flexGrow: 3, duration: 0.7, ease: "power3.out", overwrite: "auto" });

        // 2. GPU-composited Background Image Fade + Scale
        gsap.to(colorBgRef.current, {
            opacity: 0.7,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
            force3D: true
        });

        // 3. Content Reveal (GPU transform + opacity inside grid row)
        gsap.to(contentRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            overwrite: "auto",
            force3D: true
        });

        gsap.to(overlayRef.current, { opacity: 0.1, duration: 0.7, overwrite: "auto" });
        gsap.to(dividerRef.current, { opacity: 0.6, duration: 0.4, overwrite: "auto" });
    });

    const handleMouseLeave = contextSafe(() => {
        // 1. Shrink back
        gsap.to(cardRef.current, { flexGrow: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });

        // 2. Hide Background Image (GPU opacity + scale)
        gsap.to(colorBgRef.current, {
            opacity: 0,
            scale: 1.05,
            duration: 0.6,
            ease: "power3.out",
            overwrite: "auto",
            force3D: true
        });

        // 3. Hide content (GPU transform + opacity)
        gsap.to(contentRef.current, {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
            force3D: true
        });

        gsap.to(overlayRef.current, { opacity: 0.5, duration: 0.6, overwrite: "auto" });
        gsap.to(dividerRef.current, { opacity: 0.25, duration: 0.4, overwrite: "auto" });
    });

    return (
        <div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ flexGrow: 1 }}
            className="pricing-card group relative rounded-sm overflow-hidden flex flex-col justify-end p-6 md:p-8 border border-white/10 origin-center will-change-transform"
        >
            {/* Background Image & Overlays */}
            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-zinc-900">
                {/* Base Grayscale Image */}
                <img
                    src={tier.bgImage}
                    alt={`${tier.name} base`}
                    decoding="async"
                    style={{ filter: "grayscale(100%)", opacity: 0.3, transform: "scale(1.05) translateZ(0)" }}
                    className="absolute inset-0 w-full h-full object-cover origin-center"
                />
                {/* GPU-composited Colored Overlay Image */}
                <img
                    ref={colorBgRef}
                    src={tier.bgImage}
                    alt={`${tier.name} color`}
                    decoding="async"
                    style={{ opacity: 0, transform: "scale(1.05) translateZ(0)" }}
                    className="absolute inset-0 w-full h-full object-cover origin-center will-change-[transform,opacity]"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />
                <div
                    ref={overlayRef}
                    className="absolute inset-0 bg-black will-change-[opacity]"
                    style={{ opacity: 0.5 }}
                />
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full flex flex-col pointer-events-none">

                {/* Top Row: Number & Price */}
                <div
                    ref={dividerRef}
                    className="flex justify-between items-end mb-4 md:mb-8 border-b border-white pb-4 will-change-[opacity]"
                    style={{ opacity: 0.25 }}
                >
                    <span className="text-white/50 font-bold tracking-widest text-sm md:text-lg">
                        [{tier.id}]
                    </span>
                    <div className="text-right">
                        <span className="text-4xl md:text-6xl font-bold tracking-tighter">₹{tier.price}</span>
                        <span className="text-white/50 text-xs md:text-sm uppercase tracking-widest ml-1">/ {tier.period}</span>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-tight mb-2 whitespace-nowrap">
                    {tier.name}
                </h3>

                {/* Hidden Details (CSS Grid transition + GPU opacity/transform) */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                    <div
                        ref={contentRef}
                        style={{ opacity: 0, transform: "translate3d(0, 20px, 0)" }}
                        className="overflow-hidden flex flex-col will-change-[transform,opacity]"
                    >
                        <p className="text-white/70 text-sm md:text-base font-light mb-6 pr-4 lg:pr-12 mt-2">
                            {tier.desc}
                        </p>

                        <ul className="flex flex-col gap-2 mb-8">
                            {tier.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-2 text-xs md:text-sm font-medium text-white/90">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button data-hover className="w-max bg-white text-black px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors mt-auto pointer-events-auto">
                            Select {tier.name}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function Pricing() {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const [selectedCategory, setSelectedCategory] = useState('workout');

    const visibleTiers = pricingData.tiers.filter(
        (t) => t.category === selectedCategory
    );

    useGSAP(() => {
        // Header reveal
        gsap.from(headerRef.current, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
            }
        });

        // Cards staggered GPU entrance
        gsap.from(".pricing-card", {
            opacity: 0,
            y: 80,
            duration: 1.1,
            stagger: 0.15,
            ease: "power4.out",
            force3D: true,
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 65%",
            },
            clearProps: "transform"
        });

    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            className="relative w-full min-h-screen bg-black text-white font-sans flex flex-col pt-32 pb-12 overflow-hidden"
        >
            <div ref={headerRef} className="w-full max-w-7xl mx-auto px-6 md:px-12 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-10">
                <div>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none mb-2">
                        {pricingData.header.title}
                    </h2>
                    <p className="text-white/50 text-sm md:text-base font-medium uppercase tracking-widest">
                        {pricingData.header.subtitle}
                    </p>
                </div>

                {/* Category Filter Tabs */}
                <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-1">
                    {pricingData.categories.map((cat) => {
                        const active = selectedCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                                    active
                                        ? 'bg-white text-black'
                                        : 'text-white/70 hover:text-white'
                                }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-4 min-h-[540px]">
                {visibleTiers.map((tier) => (
                    <PricingCard key={tier.planId} tier={tier} />
                ))}
            </div>

            {/* Terms & Conditions */}
            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/45">
                <span className="uppercase tracking-widest text-white/60 font-medium">
                    Terms &amp; Conditions:
                </span>
                {pricingData.terms.map((term, idx) => (
                    <span key={idx}>• {term}</span>
                ))}
            </div>
        </section>
    );
}