"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        number: "01",
        title: "Restaurant Website",
        category: "Web Development",
        description:
            "A modern digital experience designed to showcase the restaurant, menu, atmosphere and make it easier for customers to connect.",
        image: "/projects/restaurant.png",
    },
];

export default function Portfolio() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            // Section label

            gsap.from(".portfolio-label", {
                y: 30,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".portfolio-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            // Heading

            gsap.from(".portfolio-heading", {
                y: 70,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".portfolio-heading",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            // Project cards

            gsap.from(".project-card", {
                y: 60,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".projects-list",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            // Image parallax

            gsap.utils
                .toArray<HTMLElement>(".project-image")
                .forEach((image) => {
                    gsap.to(image, {
                        yPercent: -8,
                        ease: "none",
                        scrollTrigger: {
                            trigger: image,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1,
                        },
                    });
                });
        },
        {
            scope: container,
        });

    return (
        <section
            id="work"
            data-cursor="VIEW"
            ref={container}
            className="portfolio-section relative overflow-hidden bg-[#02050a] px-6 py-32 text-white md:py-48"
        >
            {/* Background glow */}

            <div className="pointer-events-none absolute left-[-15%] top-[30%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[160px]" />

            <div className="mx-auto max-w-7xl">

                {/* ================================= */}
                {/* HEADER */}
                {/* ================================= */}

                <div className="portfolio-label mb-10">
                    <p className="text-xs uppercase tracking-[0.45em] text-blue-400">
                        Selected work
                    </p>
                </div>

                <div className="portfolio-heading mb-24 max-w-5xl">
                    <h2 className="text-[13vw] font-semibold leading-[0.85] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[9rem]">
                        DIGITAL
                        <br />
                        <span className="text-white/25">
                            EXPERIENCES.
                        </span>
                    </h2>

                    <p className="mt-10 max-w-xl text-base leading-relaxed text-white/40 md:text-lg">
                        We create digital experiences that don't just
                        look good — they give businesses a stronger
                        presence online.
                    </p>
                </div>

                {/* ================================= */}
                {/* PROJECTS */}
                {/* ================================= */}

                <div className="projects-list space-y-28 md:space-y-40">

                    {projects.map((project) => (
                        <article
                            key={project.number}
                            className="project-card group"
                        >

                            {/* Top information */}

                            <div className="mb-6 flex items-center justify-between border-t border-white/10 pt-5">

                                <div className="flex items-center gap-5">
                                    <span className="text-xs text-blue-400">
                                        {project.number}
                                    </span>

                                    <span className="text-xs uppercase tracking-[0.25em] text-white/30">
                                        {project.category}
                                    </span>
                                </div>

                                <span className="text-xs text-white/20">
                                    {project.number} / 03
                                </span>

                            </div>

                            {/* Image */}

                            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050a12] md:rounded-[2rem]">

                                {/* Image wrapper */}

                                <div className="relative aspect-[16/10] overflow-hidden">

                                    {/* Actual project image */}

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image absolute inset-[-5%] h-[110%] w-[110%] object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                                    />

                                    {/* Dark overlay */}

                                    <div className="absolute inset-0 bg-black/20 transition-colors duration-700 group-hover:bg-black/5" />

                                    {/* View project */}

                                    <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8">

                                        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-black/20 text-[9px] uppercase tracking-[0.2em] backdrop-blur-md transition-all duration-500 group-hover:h-24 group-hover:w-24 group-hover:bg-white group-hover:text-black md:h-24 md:w-24 md:group-hover:h-28 md:group-hover:w-28">
                                            View
                                            <br />
                                            Project
                                        </div>

                                    </div>

                                </div>
                            </div>

                            {/* Project details */}

                            <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

                                <div>
                                    <h3 className="text-3xl font-medium tracking-[-0.04em] md:text-5xl">
                                        {project.title}
                                    </h3>

                                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/40 md:text-base">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/30 transition-colors duration-300 group-hover:text-blue-400">
                                    Explore
                                    <span>↗</span>
                                </div>

                            </div>

                        </article>
                    ))}

                </div>

                {/* ================================= */}
                {/* BOTTOM CTA */}
                {/* ================================= */}

                <div className="mt-32 border-t border-white/10 pt-10 md:mt-48">

                    <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-white/30">
                                Have a project?
                            </p>

                            <p className="mt-3 text-2xl tracking-[-0.04em] md:text-4xl">
                                Let's build something.
                            </p>
                        </div>

                        <a
                            href="#contact"
                            data-cursor
                            className="group flex w-fit items-center gap-4 rounded-full border border-white/20 px-6 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-500 hover:bg-white hover:text-black"
                        >
                            Start a project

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