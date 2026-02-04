import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all duration-200 focus:outline-hidden focus-visible:ring-4 focus-visible:ring-teal-500/10 disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				default:
					"bg-teal-500 hover:bg-teal-600 text-white shadow-lg shadow-teal-500/20",
				destructive:
					"bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20",
				outline:
					"border border-white/10 bg-white/5 hover:bg-white/10 text-gray-200 shadow-sm",
				secondary:
					"bg-white/10 hover:bg-white/20 text-white border border-white/10",
				ghost: "text-gray-300 hover:text-white hover:bg-white/5",
				subtle:
					"bg-transparent text-gray-500 hover:text-gray-200 hover:bg-white/5 border border-transparent",
				link: "text-teal-400 underline-offset-4 hover:underline",
			},
			size: {
				default: "h-9 px-4 py-2",
				sm: "h-8 rounded-md px-3 text-xs",
				md: "px-6 py-3 text-base",
				lg: "h-10 rounded-md px-8",
				icon: "h-9 w-9",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : "button";
		return (
			<Comp
				className={cn(buttonVariants({ variant, size, className }))}
				ref={ref}
				{...props}
			/>
		);
	},
);
Button.displayName = "Button";

export { Button, buttonVariants };
