import type * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({
	className,

	...props
}: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(
				"field-sizing-content flex min-h-40 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base shadow-sm outline-none transition-all duration-200 placeholder:text-gray-500 focus-visible:border-teal-500/50 focus-visible:bg-white/10 focus-visible:ring-4 focus-visible:ring-teal-500/10 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-500/50 aria-invalid:ring-red-500/10",
				className,
			)}
			{...props}
		/>
	);
}

export { Textarea };
