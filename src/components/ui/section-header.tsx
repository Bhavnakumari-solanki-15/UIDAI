import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    subtitle?: string;
    badge?: string;
    align?: "left" | "center" | "right";
}

export function SectionHeader({
    title,
    subtitle,
    badge,
    align = "left",
    className,
    ...props
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                "flex flex-col gap-2 mb-8",
                align === "center" && "items-center text-center",
                align === "right" && "items-end text-right",
                className
            )}
            {...props}
        >
            {badge && (
                <Badge variant="secondary" className="w-fit mb-2">
                    {badge}
                </Badge>
            )}
            <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
            {subtitle && (
                <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
