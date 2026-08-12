"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.from(".contact-label", {
                y: 30,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".contact-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".contact-heading-line", {
                y: 100,
                stagger: 0.12,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".contact-heading",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".contact-form", {
                y: 50,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".contact-form",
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
            id="contact"
            data-cursor="START"
            ref={container}
            className="contact-section relative overflow-hidden bg-black px-6 pb-10 pt-32 text-white md:pt-48"
        >
            {/* Background */}

            <div className="pointer-events-none absolute inset-0">
                <div className="absolute bottom-[-20%] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Label */}

                <div className="contact-label mb-12 flex items-center gap-4">
                    <span className="h-px w-10 bg-blue-400" />

                    <p className="text-xs uppercase tracking-[0.4em] text-blue-400">
                        Start a project
                    </p>
                </div>

                {/* Heading */}

                <div className="contact-heading max-w-6xl overflow-hidden">
                    <h2 className="text-[14vw] font-semibold leading-[0.82] tracking-[-0.08em] sm:text-8xl md:text-[8rem] lg:text-[10rem]">
                        <span className="contact-heading-line block">
                            LET'S BUILD
                        </span>

                        <span className="contact-heading-line block text-white/25">
                            SOMETHING.
                        </span>
                    </h2>
                </div>

                {/* Intro */}

                <p className="mt-10 max-w-xl text-base leading-relaxed text-white/40 md:text-lg">
                    Have a website, growth campaign or security
                    project in mind? Tell us what you're working on
                    and let's talk.
                </p>

                {/* Form */}

                <form
                    className="contact-form mt-20 max-w-3xl"
                    onSubmit={(event) => {
                        event.preventDefault();

                        const form = event.currentTarget;

                        const formData = new FormData(form);

                        const name = formData.get("name");
                        const email = formData.get("email");
                        const service = formData.get("service");
                        const message = formData.get("message");

                        const subject = encodeURIComponent(
                            `ViktechNG Project Enquiry - ${service}`
                        );

                        const body = encodeURIComponent(
                            `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`
                        );

                        window.location.href =
                            `mailto:viktechsolutions@gmail.com?subject=${subject}&body=${body}`;
                    }}
                >
                    {/* Name */}

                    <div className="group border-b border-white/10 py-6">
                        <label
                            htmlFor="name"
                            className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-white/25"
                        >
                            Your name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="John Doe"
                            className="w-full bg-transparent text-lg text-white outline-none placeholder:text-white/15 md:text-xl"
                        />
                    </div>

                    {/* Email */}

                    <div className="group border-b border-white/10 py-6">
                        <label
                            htmlFor="email"
                            className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-white/25"
                        >
                            Email address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="john@company.com"
                            className="w-full bg-transparent text-lg text-white outline-none placeholder:text-white/15 md:text-xl"
                        />
                    </div>

                    {/* Service */}

                    <div className="group border-b border-white/10 py-6">
                        <label
                            htmlFor="service"
                            className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-white/25"
                        >
                            What do you need?
                        </label>

                        <select
                            id="service"
                            name="service"
                            defaultValue=""
                            required
                            className="w-full cursor-pointer bg-transparent text-lg text-white outline-none md:text-xl"
                        >
                            <option
                                value=""
                                disabled
                                className="bg-black"
                            >
                                Select a service
                            </option>

                            <option
                                value="Web Development"
                                className="bg-black"
                            >
                                Web Development
                            </option>

                            <option
                                value="Digital Growth"
                                className="bg-black"
                            >
                                Digital Growth
                            </option>

                            <option
                                value="Cybersecurity"
                                className="bg-black"
                            >
                                Cybersecurity
                            </option>

                            <option
                                value="Something else"
                                className="bg-black"
                            >
                                Something else
                            </option>
                        </select>
                    </div>

                    {/* Message */}

                    <div className="group border-b border-white/10 py-6">
                        <label
                            htmlFor="message"
                            className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-white/25"
                        >
                            Tell us about the project
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            placeholder="Tell us what you're looking to build..."
                            className="w-full resize-none bg-transparent text-lg text-white outline-none placeholder:text-white/15 md:text-xl"
                        />
                    </div>

                    {/* Submit */}

                    <button
                        type="submit"
                        data-cursor="SEND"
                        className="group mt-10 flex w-full items-center justify-between rounded-full border border-white/15 px-6 py-5 text-xs uppercase tracking-[0.2em] transition-all duration-500 hover:bg-white hover:text-black md:w-auto md:min-w-[260px]"
                    >
                        <span>Send enquiry</span>

                        <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </button>
                </form>

                {/* Contact information */}

                <div className="mt-32 border-t border-white/10 pt-10">

                    <div className="grid gap-10 md:grid-cols-3">

                        <div>
                            <p className="text-[9px] uppercase tracking-[0.25em] text-white/25">
                                Email
                            </p>

                            <a
                                href="mailto:viktechsolutions@gmail.com"
                                className="mt-3 block text-sm text-white/60 transition-colors hover:text-white"
                            >
                                viktechsolutions@gmail.com
                            </a>
                        </div>

                        <div>
                            <p className="text-[9px] uppercase tracking-[0.25em] text-white/25">
                                Social
                            </p>

                            <div className="mt-3 flex gap-5">
                                <a
                                    href="https://www.instagram.com/viktechng/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-white/60 transition-colors hover:text-white"
                                >
                                    <FaInstagram className="h-5 w-5" />
                                </a>

                                <a
                                    href="https://wa.me/2347044956688"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-white/60 transition-colors hover:text-white"
                                >
                                    <FaWhatsapp className="h-5 w-5" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <p className="text-[9px] uppercase tracking-[0.25em] text-white/25">
                                ViktechNG
                            </p>

                            <p className="mt-3 text-sm text-white/60">
                                Build. Grow. Secure.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Footer */}

                <footer className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-6 text-[9px] uppercase tracking-[0.2em] text-white/20 md:flex-row md:items-center md:justify-between">

                    <span>
                        © {new Date().getFullYear()} ViktechNG
                    </span>

                    <span>
                        Build. Grow. Secure.
                    </span>

                </footer>

            </div>
        </section>
    );
}