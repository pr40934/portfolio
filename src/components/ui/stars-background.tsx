"use client";
import { cn } from "@/lib/utils";
import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
} from "react";

interface StarProps {
    x: number;
    y: number;
    radius: number;
    opacity: number;
    twinkleSpeed: number | null;
}

interface StarBackgroundProps {
    starDensity?: number;
    allStarsTwinkle?: boolean;
    twinkleProbability?: number;
    minTwinkleSpeed?: number;
    maxTwinkleSpeed?: number;
    className?: string;
}

export const StarsBackground: React.FC<StarBackgroundProps> = ({
    starDensity = 0.00015,
    allStarsTwinkle = true,
    twinkleProbability = 0.7,
    minTwinkleSpeed = 0.5,
    maxTwinkleSpeed = 1,
    className,
}) => {
    const [stars, setStars] = useState<StarProps[]>([]);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const generateStars = useCallback(
        (width: number, height: number): StarProps[] => {
            const area = width * height;
            const numStars = Math.floor(area * starDensity);
            return Array.from({ length: numStars }, () => {
                const shouldTwinkle =
                    allStarsTwinkle || Math.random() < twinkleProbability;
                return {
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 0.05 + 0.5,
                    opacity: Math.random() * 0.5 + 0.5,
                    twinkleSpeed: shouldTwinkle
                        ? minTwinkleSpeed +
                        Math.random() * (maxTwinkleSpeed - minTwinkleSpeed)
                        : null,
                };
            });
        },
        [
            starDensity,
            allStarsTwinkle,
            twinkleProbability,
            minTwinkleSpeed,
            maxTwinkleSpeed,
        ]
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        let lastW = 0;
        let lastH = 0;

        const updateStars = () => {
            const { width, height } = canvas.getBoundingClientRect();
            // Mobile browsers resize the viewport when the URL bar shows/hides while
            // scrolling. Only regenerate stars when the size really changes, otherwise
            // every scroll direction change re-created all stars and re-rendered React.
            if (Math.abs(width - lastW) < 1 && Math.abs(height - lastH) < 120) return;
            lastW = width;
            lastH = height;
            canvas.width = width;
            canvas.height = height;
            setStars(generateStars(width, height));
        };

        updateStars();

        const resizeObserver = new ResizeObserver(updateStars);
        resizeObserver.observe(canvas);
        return () => resizeObserver.disconnect();
    }, [generateStars]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId = 0;
        let last = 0;
        // Twinkle cycles are 3-5s long, so ~20fps looks identical and costs a third.
        const FRAME_MS = 50;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const draw = (now: number) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#fff";
            for (const star of stars) {
                ctx.globalAlpha =
                    star.twinkleSpeed !== null && !reduceMotion
                        ? 0.5 + Math.abs(Math.sin((now * 0.001) / star.twinkleSpeed) * 0.5)
                        : star.opacity;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        };

        const render = (now: number) => {
            animationFrameId = requestAnimationFrame(render);
            if (document.hidden || now - last < FRAME_MS) return;
            last = now;
            draw(now);
        };

        if (reduceMotion) {
            draw(performance.now());
        } else {
            animationFrameId = requestAnimationFrame(render);
        }

        return () => cancelAnimationFrame(animationFrameId);
    }, [stars]);

    return (
        <canvas
            ref={canvasRef}
            className={cn("h-full w-full absolute inset-0", className)}
        />
    );
};
