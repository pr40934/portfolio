import { useEffect, useState } from "react";

function useMediaQuery(query: string, fallback = false) {
    const [matches, setMatches] = useState(() =>
        typeof window === "undefined" ? fallback : window.matchMedia(query).matches
    );

    useEffect(() => {
        const mql = window.matchMedia(query);
        const onChange = () => setMatches(mql.matches);
        onChange();
        mql.addEventListener("change", onChange);
        return () => mql.removeEventListener("change", onChange);
    }, [query]);

    return matches;
}

/** True on devices with a real mouse (desktop/laptop). False on phones and tablets. */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

/** True below the md breakpoint (768px). */
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");

/** True when the user asked the OS to reduce motion. */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
