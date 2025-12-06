import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { label: string; value: string }[];
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, options, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <select
                        className={cn(
                            "flex h-11 w-full appearance-none rounded-lg border-2 border-gray-300 bg-white px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 hover:border-gray-400 cursor-pointer",
                            error && "border-red-500 focus:ring-red-500 focus:border-red-500",
                            className
                        )}
                        ref={ref}
                        {...props}
                    >
                        <option value="" disabled selected>
                            Select option...
                        </option>
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-gray-500 pointer-events-none" />
                </div>
                {error && (
                    <p className="mt-1.5 text-sm text-red-600 font-medium">{error}</p>
                )}
            </div>
        );
    }
);
Select.displayName = "Select";

export { Select };
