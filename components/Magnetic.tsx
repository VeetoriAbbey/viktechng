"use client";

import {
    ReactNode,
    useRef,
} from "react";
import gsap from "gsap";

interface MagneticProps {
    children: ReactNode;
    strength?: number;
    className?: string;
}

export default function Magnetic({
    children,
    strength = 0.25,
    className = "",
}: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMove = (event: React.MouseEvent) => {
        if (!ref.current) return;

        if (
            window.matchMedia("(pointer: coarse)").matches
        ) {
            return;
        }

        const rect = ref.current.getBoundingClientRect();

        const x =
            event.clientX -
            (rect.left + rect.width / 2);

        const y =
            event.clientY -
            (rect.top + rect.height / 2);

        gsap.to(ref.current, {
            x: x * strength,
            y: y * strength,
            duration: 0.4,
            ease: "power3.out",
        });
    };

    const handleLeave = () => {
        if (!ref.current) return;

        gsap.to(ref.current, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.4)",
        });
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className={className}
        >
            {children}
        </div>
    );
}