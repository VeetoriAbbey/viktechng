"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const words = [
    {
        text: "BUILD.",
        color: "text-white",
    },
    {
        text: "GROW.",
        color: "text-blue-400",
    },
    {
        text: "SECURE.",
        color: "text-white/25",
    },
];

export default function BrandTransition() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            /*
             * --------------------------------
             * WORDS
             * --------------------------------
             */

            const wordElements =
                gsap.utils.toArray<HTMLElement>(".brand-word");

            wordElements.forEach((word, index) => {
                gsap.from(word, {
                    y: 100,
                    duration: 1,
                    delay: index * 0.12,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: ".brand-transition",
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    },
                });
            });

            /*
             * --------------------------------
             * CENTER LINE
             * --------------------------------
             */

            gsap.from(".brand-line", {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".brand-transition",
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                },
            });

            /*
             * --------------------------------
             * SMALL TEXT
             * --------------------------------
             */

            gsap.from(".brand-description", {
                y: 30,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".brand-description",
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            });

            /*
             * --------------------------------
             * BACKGROUND GLOW
             * --------------------------------
             */

            gsap.to(".brand-glow", {
                scale: 1.25,
                opacity: 0.8,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            /*
             * --------------------------------
             * ROTATING RING
             * --------------------------------
             */

            gsap.to(".brand-ring", {
                rotate: 360,
                duration: 30,
                repeat: -1,
                ease: "none",
            });
        },
        {
            scope: container,
        }
    );

    return (
        <section
            id="brand"
            ref={container}
            className="brand-transition relative flex min-h-[90vh] items-center overflow-hidden bg-black px-6 py-32 text-white md:min-h-screen md:py-48"
        >
            {/* ================================= */}
            {/* BACKGROUND */}
            {/* ================================= */}

            <div className="pointer-events-none absolute inset-0">

                {/* Grid */}

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                        backgroundSize: "70px 70px",
                    }}
                />

                {/* Glow */}

                <div className="brand-glow absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[160px]" />

                {/* Ring */}

                <div className="brand-ring absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035] md:h-[700px] md:w-[700px]" />

            </div>

            {/* ================================= */}
            {/* CONTENT */}
            {/* ================================= */}

            <div className="relative z-10 mx-auto w-full max-w-7xl">

                {/* Small label */}

                <div className="mb-12 flex items-center gap-4">

                    <span className="h-px w-10 bg-blue-400" />

                    <p className="text-xs uppercase tracking-[0.4em] text-blue-400">
                        The Viktech approach
                    </p>

                </div>

                {/* ================================= */}
                {/* WORDS */}
                {/* ================================= */}

                <div className="overflow-hidden">

                    {words.map((word) => (
                        <div
                            key={word.text}
                            className="overflow-hidden"
                        >
                            <h2
                                className={`brand-word ${word.color} text-[17vw] font-semibold leading-[0.78] tracking-[-0.08em] sm:text-8xl md:text-[9rem] lg:text-[11rem]`}
                            >
                                {word.text}
                            </h2>
                        </div>
                    ))}

                </div>

                {/* ================================= */}
                {/* DIVIDER */}
                {/* ================================= */}

                <div className="brand-line mt-16 h-px w-full bg-white/10 md:mt-20" />

                {/* ================================= */}
                {/* DESCRIPTION */}
                {/* ================================= */}

                <div className="brand-description mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

                    <p className="max-w-xl text-base leading-relaxed text-white/40 md:text-lg">
                        From building your digital presence to growing
                        your reach and protecting what you've built,
                        ViktechNG helps businesses move forward with
                        confidence.
                    </p>

                    <span className="text-xs uppercase tracking-[0.3em] text-white/20">
                        Build. Grow. Secure.
                    </span>

                </div>

            </div>
        </section>
    );
}