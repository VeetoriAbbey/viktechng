"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
    const container = useRef<HTMLDivElement>(null);
    const counter = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const containerElement = container.current;
        const counterElement = counter.current;

        if (!containerElement || !counterElement) return;

        const counterObject = { value: 0 };

        const timeline = gsap.timeline();

        timeline.to(counterObject, {
            value: 100,
            duration: 1.4,
            ease: "power2.inOut",

            onUpdate: () => {
                counterElement.textContent = `${Math.round(
                    counterObject.value
                )}`;
            },
        });

        timeline.to(
            ".preloader-counter",
            {
                y: -30,
                opacity: 0,
                duration: 0.4,
                ease: "power2.in",
            },
            "+=0.1"
        );

        timeline.to(
            ".preloader-line",
            {
                scaleX: 1,
                duration: 0.6,
                ease: "power3.inOut",
            },
            "<"
        );

        timeline.to(
            containerElement,
            {
                clipPath: "inset(0 0 100% 0)",
                duration: 0.9,
                ease: "power4.inOut",
            },
            "+=0.1"
        );

        timeline.set(containerElement, {
            display: "none",
        });

        return () => {
            timeline.kill();
        };
    }, []);

    return (
        <div
            ref={container}
            className="preloader fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white"
            style={{
                clipPath: "inset(0 0 0 0)",
            }}
        >
            <div className="absolute left-6 top-6 text-[9px] uppercase tracking-[0.35em] text-white/30">
                VIKTECHNG
            </div>

            <div className="absolute bottom-6 left-6 right-6">
                <div className="mb-3 flex items-center justify-between text-[9px] uppercase tracking-[0.25em]">
                    <span className="text-white/30">
                        Initializing
                    </span>

                    <span
                        ref={counter}
                        className="preloader-counter text-white/60"
                    >
                        0
                    </span>
                </div>

                <div className="h-px w-full overflow-hidden bg-white/10">
                    <div className="preloader-line h-full w-full origin-left scale-x-0 bg-blue-400" />
                </div>
            </div>

            <div className="text-center">
                <div className="mb-5 text-5xl font-semibold tracking-[-0.08em] md:text-7xl">
                    <img
                        src="/logo.png"
                        alt="VIKTECH"
                        className="h-8 w-auto"
                    />
                </div>

                <p className="text-[9px] uppercase tracking-[0.5em] text-white/30">
                    Build. Grow. Secure.
                </p>
            </div>
        </div>
    );
}