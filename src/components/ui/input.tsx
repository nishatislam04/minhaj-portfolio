import type * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
	return (
		<input
			type={type}
			data-slot="input"
			className={cn(
				"h-14 w-full min-w-0 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-base shadow-sm outline-none transition-all duration-200 selection:bg-teal-500/30 selection:text-teal-200 file:border-0 file:bg-transparent file:font-medium file:text-gray-300 file:text-sm placeholder:text-gray-500 focus-visible:border-teal-500/50 focus-visible:bg-white/10 focus-visible:ring-4 focus-visible:ring-teal-500/10 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-500/50 aria-invalid:ring-red-500/10",
				className,
			)}
			{...props}
		/>
	);
}

export { Input };
