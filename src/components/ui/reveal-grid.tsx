import React, { useRef, useCallback, useEffect } from "react";
import { useScroll } from "framer-motion";

interface RevealGridProps {
    children: React.ReactNode;
    className?: string;
    maskSize?: number;
}

export function RevealGrid({ children, className = "", maskSize = 220 }: RevealGridProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    
    // We use refs to store the latest mouse and scroll positions so they don't fight
    const mousePosRef = useRef({ x: -9999, y: -9999, active: false });
    const scrollPosRef = useRef({ leftX: -9999, centerX: -9999, rightX: -9999, y: -9999, active: false });

    const rafRef = useRef(0);

    // Central function to update all 4 mask gradients (1 for mouse, 3 for scroll: left, center, right).
    // All layout reads happen first, then all style writes, so the browser lays out once per frame
    // instead of once per card (read/write interleaving caused forced reflows while scrolling).
    const applyMasks = useCallback(() => {
        rafRef.current = 0;
        const container = containerRef.current;
        if (!container) return;

        const overlays = Array.from(container.querySelectorAll<HTMLElement>("[data-reveal-overlay]"));
        const cRect = container.getBoundingClientRect();
        const rects = overlays.map((o) => o.getBoundingClientRect());
        const mouse = mousePosRef.current;
        const scroll = scrollPosRef.current;
        const half = maskSize / 2;
        const off = "-9999px -9999px";

        overlays.forEach((overlay, idx) => {
            const oRect = rects[idx];
            const pos1 = mouse.active
                ? `${mouse.x - oRect.left - half}px ${mouse.y - oRect.top - half}px`
                : off;

            let pos2 = off, pos3 = off, pos4 = off;
            if (scroll.active) {
                const sy = cRect.top + scroll.y - oRect.top - half;
                pos2 = `${cRect.left + scroll.leftX - oRect.left - half}px ${sy}px`;
                pos3 = `${cRect.left + scroll.centerX - oRect.left - half}px ${sy}px`;
                pos4 = `${cRect.left + scroll.rightX - oRect.left - half}px ${sy}px`;
            }

            const value = `${pos1}, ${pos2}, ${pos3}, ${pos4}`;
            overlay.style.webkitMaskPosition = value;
            overlay.style.maskPosition = value;
            overlay.style.opacity = mouse.active || scroll.active ? "1" : "0";
        });
    }, [maskSize]);

    // Coalesce many mouse/scroll events into at most one update per frame
    const updateMasks = useCallback(() => {
        if (!rafRef.current) rafRef.current = requestAnimationFrame(applyMasks);
    }, [applyMasks]);

    useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            mousePosRef.current = { x: e.clientX, y: e.clientY, active: true };
            updateMasks();
        },
        [updateMasks]
    );

    const handleMouseLeave = useCallback(() => {
        mousePosRef.current.active = false;
        updateMasks();
    }, [updateMasks]);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 60%", "end 40%"],
    });

    useEffect(() => {
        return scrollYProgress.on("change", (v) => {
            const container = containerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;

            if (v <= 0) {
                scrollPosRef.current.active = false;
            } else {
                // Clamp v to 1 so when scroll ends, glow stays locked at the bottom
                const clamped = Math.min(v, 1);
                const y       = clamped * height;
                const leftX   = 0;          // left outer border
                const centerX = width / 2;  // center vertical border
                const rightX  = width;      // right outer border

                scrollPosRef.current = { leftX, centerX, rightX, y, active: true };
            }
            updateMasks();
        });
    }, [scrollYProgress, updateMasks]);

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </div>
    );
}
