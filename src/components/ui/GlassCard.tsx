import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

/**
 * A reusable Glassmorphism card component.
 */
export default function GlassCard({ children, className }: GlassCardProps) {
    return (
        <div className={cn(
            "glass rounded-[2rem] overflow-hidden transition-all duration-500",
            "hover:translate-y-[-5px] hover:shadow-[0_20px_40px_var(--shadow)]",
            className
        )}>
            {children}
        </div>
    );
}
