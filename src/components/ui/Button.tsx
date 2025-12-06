import * as React from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white shadow-sm hover:shadow-md active:scale-95",
                    {
                        "bg-brand-red text-white hover:bg-brand-darkRed shadow-red-200": variant === "primary",
                        "bg-brand-blue text-white hover:bg-opacity-90 shadow-blue-200": variant === "secondary",
                        "border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 bg-white text-gray-700": variant === "outline",
                        "hover:bg-gray-100 hover:text-gray-900 text-gray-600": variant === "ghost",
                        "bg-red-600 text-white hover:bg-red-700 shadow-red-200": variant === "danger",
                        "h-9 px-4 text-xs": size === "sm",
                        "h-11 py-2 px-6": size === "md",
                        "h-12 px-8 text-base": size === "lg",
                        "h-10 w-10": size === "icon",
                    },
                    className
                )}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading ? (
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : null}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
