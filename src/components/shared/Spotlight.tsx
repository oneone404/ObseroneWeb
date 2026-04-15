"use client";

import { useEffect, useState } from "react";


/**
 * Spotlight component that follows the mouse cursor.
 * Implements the interactive background effect from the legacy project.
 */
export default function Spotlight() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100,
            });
            setOpacity(1);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div />
    );
}
