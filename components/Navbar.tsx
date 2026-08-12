"use client";

import { useEffect, useState } from "react";

const navItems = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Security", href: "#security" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <header
                className={`fixed left-0 top-0 z-[100] w-full px-5 transition-all duration-500 md:px-8 ${scrolled ? "py-4" : "py-6 md:py-8"
                    }`}
            >
                <nav
                    className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${scrolled
                        ? "border border-white/10 bg-black/70 backdrop-blur-xl"
                        : "border border-transparent bg-transparent"
                        }`}
                >
                    {/* Logo */}

                    <a
                        href="#top"
                        onClick={closeMenu}
                        className="relative z-[110] flex items-center gap-2"
                    >
                        <img
                            src="/logo.png"
                            alt="VIKTECH"
                            className="h-8 w-auto"
                        />

                        <span className="text-sm font-medium tracking-[-0.03em] text-white md:text-base">
                            VIKTECHNG
                        </span>
                    </a>

                    {/* Desktop navigation */}

                    <div className="hidden items-center gap-8 md:flex">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-[10px] uppercase tracking-[0.2em] text-white/45 transition-colors duration-300 hover:text-white"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTA */}

                    <a
                        href="#contact"
                        className="hidden rounded-full border border-white/15 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-black md:block"
                    >
                        Start a project
                    </a>

                    {/* Mobile menu button */}

                    <div id="mobile-navigation">
                        <button
                            type="button"
                            aria-label={
                                menuOpen ? "Close navigation" : "Open navigation"
                            }
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setMenuOpen((open) => !open)}
                            className="relative z-[110] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] md:hidden"
                        >
                            <span className="relative block h-3.5 w-4">
                                <span
                                    className={`absolute left-0 top-0 h-px w-4 bg-white transition-transform duration-300 ${menuOpen
                                        ? "translate-y-[6px] rotate-45"
                                        : ""
                                        }`}
                                />

                                <span
                                    className={`absolute left-0 top-[6px] h-px w-4 bg-white transition-all duration-300 ${menuOpen
                                        ? "opacity-0"
                                        : "opacity-100"
                                        }`}
                                />

                                <span
                                    className={`absolute left-0 top-3 h-px w-4 bg-white transition-transform duration-300 ${menuOpen
                                        ? "-translate-y-[6px] -rotate-45"
                                        : ""
                                        }`}
                                />
                            </span>
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile navigation */}

            <div
                className={`fixed inset-0 z-[90] flex items-center justify-center bg-black px-6 transition-all duration-500 md:hidden ${menuOpen
                    ? "pointer-events-auto opacity-100"
                    : "pointer-events-none opacity-0"
                    }`}
            >
                <div className="w-full max-w-sm">

                    <p className="mb-8 text-[9px] uppercase tracking-[0.4em] text-blue-400">
                        Navigation
                    </p>

                    <div className="border-t border-white/10">
                        {navItems.map((item, index) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={closeMenu}
                                className="flex items-center justify-between border-b border-white/10 py-6"
                            >
                                <span className="text-3xl font-medium tracking-[-0.05em] text-white">
                                    {item.label}
                                </span>

                                <span className="text-white/30">
                                    0{index + 1}
                                </span>
                            </a>
                        ))}
                    </div>

                    <a
                        href="#contact"
                        onClick={closeMenu}
                        className="mt-8 flex items-center justify-between rounded-full bg-white px-6 py-4 text-xs uppercase tracking-[0.2em] text-black"
                    >
                        Start a project

                        <span>→</span>
                    </a>

                </div>
            </div>
        </>
    );
}