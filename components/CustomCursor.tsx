"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursor = useRef<HTMLDivElement>(null);
    const label = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const cursorElement = cursor.current;
        const labelElement = label.current;

        if (!cursorElement || !labelElement) return;

        // Don't enable custom cursor on touch devices
        if (window.matchMedia("(pointer: coarse)").matches) {
            return;
        }

        const moveX = gsap.quickTo(cursorElement, "x", {
            duration: 0.35,
            ease: "power3",
        });

        const moveY = gsap.quickTo(cursorElement, "y", {
            duration: 0.35,
            ease: "power3",
        });

        const mouseMove = (event: MouseEvent) => {
            moveX(event.clientX);
            moveY(event.clientY);
        };

        const mouseEnter = () => {
            gsap.to(cursorElement, {
                opacity: 1,
                duration: 0.2,
            });
        };

        const mouseLeave = () => {
            gsap.to(cursorElement, {
                opacity: 0,
                duration: 0.2,
            });
        };

        const setDefault = () => {
            gsap.to(cursorElement, {
                width: 18,
                height: 18,
                duration: 0.3,
                ease: "power3.out",
            });

            gsap.to(labelElement, {
                opacity: 0,
                scale: 0.7,
                duration: 0.2,
            });
        };

        const setHover = (text: string) => {
            gsap.to(cursorElement, {
                width: 90,
                height: 90,
                duration: 0.4,
                ease: "power3.out",
            });

            labelElement.textContent = text;

            gsap.to(labelElement, {
                opacity: 1,
                scale: 1,
                duration: 0.3,
                ease: "power3.out",
            });
        };

        const handleMouseOver = (event: MouseEvent) => {
            const target = event.target as HTMLElement;

            const interactive = target.closest(
                "a, button, [data-cursor]"
            ) as HTMLElement | null;

            if (!interactive) {
                setDefault();
                return;
            }

            const cursorText =
                interactive.getAttribute("data-cursor") ||
                "VIEW";

            setHover(cursorText);
        };

        document.addEventListener("mousemove", mouseMove);
        document.addEventListener("mouseover", handleMouseOver);

        document.documentElement.addEventListener(
            "mouseenter",
            mouseEnter
        );

        document.documentElement.addEventListener(
            "mouseleave",
            mouseLeave
        );

        setDefault();

        return () => {
            document.removeEventListener(
                "mousemove",
                mouseMove
            );

            document.removeEventListener(
                "mouseover",
                handleMouseOver
            );

            document.documentElement.removeEventListener(
                "mouseenter",
                mouseEnter
            );

            document.documentElement.removeEventListener(
                "mouseleave",
                mouseLeave
            );
        };
    }, []);

    return (
        <div
            ref={cursor}
            className="pointer-events-none fixed left-0 top-0 z-[9998] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/5 opacity-0 backdrop-blur-sm"
            style={{
                width: 18,
                height: 18,
            }}
        >
            <span
                ref={label}
                className="scale-75 text-[8px] uppercase tracking-[0.15em] text-white opacity-0"
            />
        </div>
    );
}