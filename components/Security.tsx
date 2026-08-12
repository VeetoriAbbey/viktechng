"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Security() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            /* -------------------------------- */
            /* HEADER */
            /* -------------------------------- */

            gsap.from(".security-label", {
                y: 30,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".security-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".security-heading-line", {
                y: 100,
                stagger: 0.12,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".security-heading",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            /* -------------------------------- */
            /* SECURITY PANEL */
            /* -------------------------------- */

            gsap.from(".security-panel", {
                y: 80,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".security-panel",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            /* -------------------------------- */
            /* SCAN LINE */
            /* -------------------------------- */

            gsap.to(".scan-line", {
                top: "100%",
                duration: 2.5,
                repeat: -1,
                ease: "none",
            });

            /* -------------------------------- */
            /* CORE PULSE */
            /* -------------------------------- */

            gsap.to(".security-core", {
                scale: 1.15,
                opacity: 0.7,
                duration: 1.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            /* -------------------------------- */
            /* STATUS DOTS */
            /* -------------------------------- */

            gsap.utils
                .toArray<HTMLElement>(".status-dot")
                .forEach((dot, index) => {
                    gsap.to(dot, {
                        opacity: 0.25,
                        duration: 0.8 + index * 0.2,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });
                });
        },
        {
            scope: container,
        }
    );

    return (
        <section
            id="security"
            data-cursor="SECURE"
            ref={container}
            className="security-section relative overflow-hidden bg-black px-6 py-32 text-white md:py-48"
        >
            {/* ================================= */}
            {/* BACKGROUND */}
            {/* ================================= */}

            <div className="pointer-events-none absolute inset-0">

                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                        backgroundSize: "80px 80px",
                    }}
                />

                <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

            </div>

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* ================================= */}
                {/* LABEL */}
                {/* ================================= */}

                <div className="security-label mb-12 flex items-center gap-4">

                    <span className="h-px w-10 bg-blue-400" />

                    <p className="text-xs uppercase tracking-[0.4em] text-blue-400">
                        Security / 03
                    </p>

                </div>

                {/* ================================= */}
                {/* HEADING */}
                {/* ================================= */}

                <div className="security-heading max-w-6xl overflow-hidden">

                    <h2 className="text-[12vw] font-semibold leading-[0.85] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[8rem]">

                        <span className="security-heading-line block">
                            YOUR DIGITAL
                        </span>

                        <span className="security-heading-line block">
                            PRESENCE HAS
                        </span>

                        <span className="security-heading-line block text-white/25">
                            AN ATTACK SURFACE.
                        </span>

                    </h2>

                </div>

                {/* ================================= */}
                {/* CONTENT */}
                {/* ================================= */}

                <div className="mt-24 grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

                    {/* TEXT */}

                    <div className="max-w-lg">

                        <p className="text-lg leading-relaxed text-white/45 md:text-xl">
                            A beautiful website is only part of the job.
                            Your digital infrastructure also needs to be
                            protected.
                        </p>

                        <p className="mt-6 text-sm leading-relaxed text-white/30">
                            We assess websites and applications to identify
                            vulnerabilities before they become real-world
                            problems.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-2">

                            {[
                                "Penetration Testing",
                                "Security Audits",
                                "Vulnerability Assessment",
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.15em] text-white/40"
                                >
                                    {item}
                                </span>
                            ))}

                        </div>

                    </div>

                    {/* ================================= */}
                    {/* SECURITY INTERFACE */}
                    {/* ================================= */}

                    <div className="security-panel relative aspect-square overflow-hidden rounded-[2rem] border border-blue-400/10 bg-[#020811]">

                        {/* Grid */}

                        <div
                            className="absolute inset-0 opacity-[0.06]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
                                backgroundSize: "50px 50px",
                            }}
                        />

                        {/* Scan line */}

                        <div className="scan-line absolute left-0 top-0 z-20 h-px w-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.9)]" />

                        {/* Center core */}

                        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">

                            {/* Outer ring */}

                            <div className="absolute h-72 w-72 rounded-full border border-blue-400/10" />

                            {/* Middle ring */}

                            <div className="absolute h-52 w-52 rounded-full border border-blue-400/15" />

                            {/* Inner ring */}

                            <div className="absolute h-32 w-32 rounded-full border border-blue-400/25" />

                            {/* Core */}

                            <div className="security-core relative flex h-20 w-20 items-center justify-center rounded-full border border-blue-400/50 bg-blue-400/10 shadow-[0_0_80px_rgba(59,130,246,0.35)]">

                                <div className="h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_25px_rgba(59,130,246,1)]" />

                            </div>

                        </div>

                        {/* ================================= */}
                        {/* NODES */}
                        {/* ================================= */}

                        <div className="absolute left-[20%] top-[20%]">

                            <div className="status-dot h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />

                            <span className="absolute left-4 top-[-5px] whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/30">
                                Endpoint
                            </span>

                        </div>

                        <div className="absolute right-[20%] top-[30%]">

                            <div className="status-dot h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />

                            <span className="absolute right-4 top-[-5px] whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/30">
                                Application
                            </span>

                        </div>

                        <div className="absolute bottom-[25%] left-[25%]">

                            <div className="status-dot h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />

                            <span className="absolute left-4 top-[-5px] whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/30">
                                Website
                            </span>

                        </div>

                        <div className="absolute bottom-[18%] right-[25%]">

                            <div className="status-dot h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />

                            <span className="absolute right-4 top-[-5px] whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/30">
                                Network
                            </span>

                        </div>

                        {/* ================================= */}
                        {/* TOP STATUS */}
                        {/* ================================= */}

                        <div className="absolute left-6 right-6 top-6 flex items-center justify-between">

                            <div className="flex items-center gap-2">

                                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />

                                <span className="text-[8px] uppercase tracking-[0.25em] text-white/40">
                                    System scan
                                </span>

                            </div>

                            <span className="text-[8px] uppercase tracking-[0.25em] text-blue-400">
                                Active
                            </span>

                        </div>

                        {/* ================================= */}
                        {/* BOTTOM STATUS */}
                        {/* ================================= */}

                        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">

                            <div>

                                <p className="text-[8px] uppercase tracking-[0.25em] text-white/25">
                                    Protection status
                                </p>

                                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-white/80">
                                    Monitoring
                                </p>

                            </div>

                            <span className="text-[8px] uppercase tracking-[0.2em] text-white/20">
                                VIKTECHNG / SECURE
                            </span>

                        </div>

                    </div>

                </div>

                {/* ================================= */}
                {/* CTA */}
                {/* ================================= */}

                <div className="mt-24 border-t border-white/10 pt-10">

                    <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

                        <div>

                            <p className="text-xs uppercase tracking-[0.3em] text-white/25">
                                Don't wait for a breach.
                            </p>

                            <p className="mt-3 text-2xl tracking-[-0.04em] md:text-4xl">
                                Test your security.
                            </p>

                        </div>

                        <a
                            href="#contact"
                            data-cursor
                            className="group flex w-fit items-center gap-4 rounded-full border border-blue-400/30 px-6 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-500 hover:bg-blue-400 hover:text-black"
                        >
                            Request a security assessment

                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>

                        </a>

                    </div>

                </div>

            </div>
        </section>
    );
}