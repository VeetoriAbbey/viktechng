"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";

export default function SmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
            touchMultiplier: 1.5,
        });

        const update = (time: number) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);

        gsap.ticker.lagSmoothing(0);

        const handleAnchorClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement;

            const link = target.closest(
                'a[href^="#"]'
            ) as HTMLAnchorElement | null;

            if (!link) return;

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const targetElement =
                document.querySelector<HTMLElement>(href);

            if (!targetElement) return;

            event.preventDefault();

            lenis.scrollTo(targetElement, {
                offset: 0,
                duration: 1.2,
            });
        };

        document.addEventListener(
            "click",
            handleAnchorClick
        );

        return () => {
            gsap.ticker.remove(update);

            document.removeEventListener(
                "click",
                handleAnchorClick
            );

            lenis.destroy();
        };
    }, []);

    return null;
}