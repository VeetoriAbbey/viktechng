"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        number: "01",
        title: "Web Development",
        shortTitle: "BUILD",
        description:
            "High-performance websites and digital experiences designed to make your business look credible, communicate clearly, and convert visitors into customers.",
        tags: ["Websites", "Landing Pages", "Web Apps"],
    },
    {
        number: "02",
        title: "Digital Growth",
        shortTitle: "GROW",
        description:
            "We help businesses reach the right audience through digital advertising, content strategy, and conversion-focused campaigns.",
        tags: ["Meta Ads", "Google Ads", "Growth"],
    },
    {
        number: "03",
        title: "Cybersecurity",
        shortTitle: "SECURE",
        description:
            "Identify weaknesses before attackers do. We assess websites and applications to uncover vulnerabilities and strengthen your digital presence.",
        tags: ["Pentesting", "Security Audits", "Hardening"],
    },
];

export default function Services() {
    const container = useRef<HTMLDivElement>(null);
    const [activeService, setActiveService] = useState(0);

    useGSAP(
        () => {
            /*
             * IMPORTANT:
             * We are NOT animating opacity here.
             * The text must remain visible even if
             * ScrollTrigger/Lenis behaves differently.
             */

            gsap.from(".services-label", {
                y: 30,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".services-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".services-heading", {
                y: 60,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".services-heading",
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".service-row", {
                y: 35,
                duration: 0.7,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".services-list",
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            });
        },
        {
            scope: container,
        }
    );

    return (
        <section
            id="services"
            ref={container}
            className="services-section relative overflow-hidden bg-black px-6 py-32 text-white md:py-48"
        >
            {/* Background glow */}

            <div className="pointer-events-none absolute right-[-10%] top-[30%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]" />

            <div className="mx-auto max-w-7xl">

                {/* ================================= */}
                {/* SECTION LABEL */}
                {/* ================================= */}

                <div className="services-label mb-10">
                    <p className="text-xs uppercase tracking-[0.45em] text-blue-400">
                        What we do
                    </p>
                </div>

                {/* ================================= */}
                {/* HEADING */}
                {/* ================================= */}

                <div className="services-heading mb-20 max-w-4xl">
                    <h2 className="text-[12vw] font-semibold leading-[0.85] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[8rem]">
                        BUILD.
                        <br />
                        GROW.
                        <br />
                        <span className="text-white/25">
                            SECURE.
                        </span>
                    </h2>
                </div>

                {/* ================================= */}
                {/* SERVICES */}
                {/* ================================= */}

                <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">

                    {/* LEFT SIDE */}

                    <div className="services-list border-t border-white/10">

                        {services.map((service, index) => {
                            const active = activeService === index;

                            return (
                                <button
                                    key={service.number}
                                    type="button"
                                    onMouseEnter={() =>
                                        setActiveService(index)
                                    }
                                    onFocus={() =>
                                        setActiveService(index)
                                    }
                                    onClick={() =>
                                        setActiveService(index)
                                    }
                                    className={`service-row group flex w-full items-center border-b border-white/10 py-7 text-left transition-all duration-500 md:py-10 ${active ? "pl-3" : "pl-0"
                                        }`}
                                >

                                    {/* NUMBER */}

                                    <span
                                        className={`mr-5 w-8 shrink-0 text-xs transition-colors duration-300 ${active
                                            ? "text-blue-400"
                                            : "text-white/30"
                                            }`}
                                    >
                                        {service.number}
                                    </span>

                                    {/* SERVICE NAME */}

                                    <span
                                        className={`text-[7.5vw] font-medium leading-none tracking-[-0.05em] transition-colors duration-500 sm:text-5xl md:text-6xl ${active
                                            ? "text-white"
                                            : "text-white/40 group-hover:text-white/70"
                                            }`}
                                    >
                                        {service.title}
                                    </span>

                                    {/* ARROW */}

                                    <span
                                        className={`ml-auto shrink-0 text-2xl transition-all duration-500 ${active
                                            ? "translate-x-0 opacity-100"
                                            : "-translate-x-3 opacity-0"
                                            }`}
                                    >
                                        ↗
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* ================================= */}
                    {/* DESKTOP VISUAL */}
                    {/* ================================= */}

                    <div className="service-visual relative hidden aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-[#050a12] lg:block">

                        {/* Grid */}

                        <div
                            className="absolute inset-0 opacity-[0.07]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                                backgroundSize: "50px 50px",
                            }}
                        />

                        {/* Glow */}

                        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

                        {/* Dynamic visual */}

                        <div
                            key={activeService}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            {activeService === 0 && (
                                <WebVisual />
                            )}

                            {activeService === 1 && (
                                <GrowthVisual />
                            )}

                            {activeService === 2 && (
                                <SecurityVisual />
                            )}
                        </div>

                        {/* Bottom information */}

                        <div className="absolute bottom-8 left-8 right-8">
                            <div className="flex items-end justify-between">

                                <div>
                                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-blue-400">
                                        Service {services[activeService].number}
                                    </p>

                                    <p className="text-2xl font-medium tracking-[-0.04em]">
                                        {services[activeService].shortTitle}
                                    </p>
                                </div>

                                <p className="text-xs text-white/30">
                                    {services[activeService].number}/03
                                </p>

                            </div>
                        </div>
                    </div>
                </div>

                {/* ================================= */}
                {/* DESCRIPTION */}
                {/* ================================= */}

                <div className="mt-12 max-w-xl lg:mt-16">
                    <p className="text-base leading-relaxed text-white/50 md:text-lg">
                        {services[activeService].description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {services[activeService].tags.map(
                            (tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full border border-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.15em] text-white/40"
                                >
                                    {tag}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}


/* ================================= */
/* WEB DEVELOPMENT */
/* ================================= */

function WebVisual() {
    return (
        <div className="relative h-64 w-72">

            <div className="absolute left-0 top-8 h-44 w-72 rounded-xl border border-white/10 bg-black shadow-2xl">

                <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </div>

                <div className="p-5">

                    <div className="h-2 w-20 rounded-full bg-blue-400/60" />

                    <div className="mt-5 h-3 w-40 rounded-full bg-white/80" />

                    <div className="mt-2 h-2 w-28 rounded-full bg-white/20" />

                    <div className="mt-6 flex gap-2">
                        <div className="h-12 flex-1 rounded-lg bg-blue-500/20" />
                        <div className="h-12 flex-1 rounded-lg bg-white/5" />
                    </div>

                </div>
            </div>
        </div>
    );
}


/* ================================= */
/* DIGITAL GROWTH */
/* ================================= */

function GrowthVisual() {
    return (
        <div className="relative flex h-64 w-72 items-end justify-center gap-4">

            <div className="h-20 w-12 rounded-t-lg bg-blue-400/20" />

            <div className="h-32 w-12 rounded-t-lg bg-blue-400/40" />

            <div className="h-44 w-12 rounded-t-lg bg-blue-400/60" />

            <div className="h-56 w-12 rounded-t-lg bg-blue-400" />

            <div className="absolute bottom-8 left-8 right-8 h-px bg-white/20" />

            <div className="absolute left-16 top-8 h-24 w-32 rotate-[-25deg] border-t-2 border-blue-400" />

        </div>
    );
}


/* ================================= */
/* CYBERSECURITY */
/* ================================= */

function SecurityVisual() {
    return (
        <div className="relative flex h-64 w-64 items-center justify-center">

            <div className="absolute h-56 w-56 rounded-full border border-blue-400/10" />

            <div className="absolute h-44 w-44 rounded-full border border-blue-400/20" />

            <div className="absolute h-32 w-32 rounded-full border border-blue-400/30" />

            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-blue-400/50 bg-blue-400/10 shadow-[0_0_80px_rgba(59,130,246,0.25)]">

                <div className="h-4 w-4 rounded-full bg-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.8)]" />

            </div>

            <div className="absolute left-2 top-24 h-2 w-2 rounded-full bg-blue-400" />

            <div className="absolute right-8 top-8 h-2 w-2 rounded-full bg-blue-300" />

            <div className="absolute bottom-5 right-16 h-2 w-2 rounded-full bg-blue-500" />

        </div>
    );
}