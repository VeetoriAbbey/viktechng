"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Magnetic from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const hero = container.current;

            if (!hero) return;

            // --------------------------------
            // HERO TEXT ENTRANCE
            // --------------------------------

            const intro = gsap.timeline({
                delay: 2.1,
            });

            intro
                .from(".hero-label", {
                    opacity: 0,
                    y: 20,
                    duration: 0.6,
                    ease: "power3.out",
                })
                .from(
                    ".hero-title-line",
                    {
                        y: 120,
                        opacity: 0,
                        stagger: 0.12,
                        duration: 1,
                        ease: "power4.out",
                    },
                    "-=0.2"
                )
                .from(
                    ".hero-description",
                    {
                        opacity: 0,
                        y: 30,
                        duration: 0.7,
                        ease: "power3.out",
                    },
                    "-=0.5"
                )
                .from(
                    ".hero-cta",
                    {
                        opacity: 0,
                        y: 25,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.4"
                );

            // --------------------------------
            // BACKGROUND GRID
            // --------------------------------

            gsap.to(".hero-grid", {
                y: 80,
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // --------------------------------
            // BLUE GLOW
            // --------------------------------

            gsap.to(".hero-glow", {
                x: 100,
                y: -80,
                scale: 1.25,
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 2,
                },
            });

            // --------------------------------
            // DIGITAL NODES
            // --------------------------------

            gsap.utils
                .toArray<HTMLElement>(".hero-node")
                .forEach((node, index) => {
                    gsap.to(node, {
                        y: index % 2 === 0 ? -60 : 60,
                        x: index % 3 === 0 ? 40 : -40,
                        scrollTrigger: {
                            trigger: hero,
                            start: "top top",
                            end: "bottom top",
                            scrub: 2 + index * 0.2,
                        },
                    });
                });

            // --------------------------------
            // FLOATING ANIMATION
            // --------------------------------

            gsap.utils
                .toArray<HTMLElement>(".floating-node")
                .forEach((node, index) => {
                    gsap.to(node, {
                        y: index % 2 === 0 ? -15 : 15,
                        duration: 2 + index * 0.5,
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
            id="top"
            ref={container}
            className="hero relative flex min-h-screen items-center overflow-hidden bg-black px-6 text-white"
        >
            {/* ======================================== */}
            {/* BACKGROUND GRID */}
            {/* ======================================== */}

            <div
                className="hero-grid pointer-events-none absolute inset-[-10%] opacity-[0.08]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
                    backgroundSize: "70px 70px",
                }}
            />

            {/* ======================================== */}
            {/* BLUE ATMOSPHERIC GLOW */}
            {/* ======================================== */}

            <div className="hero-glow pointer-events-none absolute left-[55%] top-[35%] h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px] md:h-[650px] md:w-[650px]" />

            {/* ======================================== */}
            {/* DIGITAL CONNECTIONS */}
            {/* ======================================== */}

            <div className="pointer-events-none absolute inset-0 hidden opacity-40 md:block">
                <div className="absolute left-[8%] top-[30%] h-px w-[30%] rotate-[8deg] bg-blue-400/20" />

                <div className="absolute right-[5%] top-[42%] h-px w-[35%] rotate-[-12deg] bg-blue-400/20" />

                <div className="absolute left-[15%] bottom-[25%] h-px w-[25%] rotate-[-20deg] bg-blue-400/10" />

                <div className="absolute left-[18%] top-[15%] h-[55%] w-px rotate-[12deg] bg-blue-400/10" />

                <div className="absolute right-[22%] top-[20%] h-[50%] w-px rotate-[-15deg] bg-blue-400/10" />

                <div className="floating-node hero-node absolute left-[17%] top-[28%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.8)]" />

                <div className="floating-node hero-node absolute right-[17%] top-[40%] h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.8)]" />

                <div className="floating-node hero-node absolute left-[27%] bottom-[23%] h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.8)]" />

                <div className="floating-node hero-node absolute right-[28%] bottom-[28%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
            </div>

            {/* ======================================== */}
            {/* MAIN CONTENT */}
            {/* ======================================== */}

            <div className="relative z-10 mx-auto w-full max-w-7xl">
                <div className="max-w-6xl">

                    {/* Label */}

                    <p className="hero-label mb-8 pt-20 text-xs uppercase tracking-[0.45em] text-blue-400">
                        Digital solutions / ViktechNG
                    </p>

                    {/* Heading */}

                    <div className="overflow-hidden">
                        <h1 className="max-w-7xl text-[15vw] font-semibold leading-[0.8] tracking-[-0.08em] sm:text-7xl md:text-8xl lg:text-[10rem]">

                            <span className="hero-title-line block">
                                BUILD.
                            </span>

                            <span className="hero-title-line block">
                                GROW.
                            </span>

                            <span className="hero-title-line block text-white/25">
                                SECURE.
                            </span>

                        </h1>
                    </div>

                    {/* Bottom information */}

                    <div className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">

                        <p className="hero-description max-w-xl text-base leading-relaxed text-white/50 md:text-lg">
                            We build digital experiences, help businesses grow online,
                            and strengthen the technology behind them.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/40">
                                Web Development
                            </span>

                            <span className="rounded-full border border-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/40">
                                Digital Growth
                            </span>

                            <span className="rounded-full border border-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/40">
                                Cybersecurity
                            </span>
                        </div>

                        <Magnetic strength={0.25}>
                            <div className="hero-cta mt-10 flex flex-col gap-3 sm:flex-row">

                                <a
                                    href="#work"
                                    data-cursor="VIEW"
                                    className="group flex items-center justify-between gap-8 rounded-full bg-white px-6 py-4 text-xs uppercase tracking-[0.2em] text-black transition-transform duration-300 hover:scale-[1.03]"
                                >
                                    Explore our work

                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </a>

                                <a
                                    href="#contact"
                                    data-cursor="START"
                                    className="group flex items-center justify-between gap-8 rounded-full border border-white/15 px-6 py-4 text-xs uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white/40"
                                >
                                    Start a project

                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </a>

                            </div>
                        </Magnetic>
                    </div>
                </div>
            </div>

            {/* ======================================== */}
            {/* SCROLL INDICATOR */}
            {/* ======================================== */}

            <div className="absolute bottom-8 right-6 hidden items-center gap-4 md:flex">

                <span className="text-[9px] uppercase tracking-[0.3em] text-white/20">
                    Abuja / Nigeria
                </span>

                <div className="h-10 w-px bg-white/20" />

                <span className="text-[9px] uppercase tracking-[0.3em] text-white/20">
                    Scroll to explore
                </span>

                <div className="h-10 w-px bg-white/20" />

            </div>
        </section>
    );
}