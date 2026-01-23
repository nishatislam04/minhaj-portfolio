"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroButtonProps {
	jumpTo?: string;
	href?: string;
	text: string;
	children: React.ReactNode;
	className?: string;
}

export default function HeroButton({
	jumpTo,
	href,
	text,
	children,
	className,
}: HeroButtonProps) {
	const handleClick = () => {
		if (href) {
			window.open(href, "_blank", "noopener,noreferrer");
		} else if (jumpTo) {
			const element = document.getElementById(jumpTo);
			if (element) {
				element.scrollIntoView({ behavior: "smooth" });
			}
		}
	};

	const baseStyles =
		"inline-flex items-center justify-center gap-4 border border-white/15 px-6 h-12 rounded-xl transition-all duration-300 hover:border-white/30 hover:bg-white/5 hover:scale-105 active:scale-95 min-w-[170px] max-w-[170px]";

	return (
		<Button
			variant="ghost"
			onClick={handleClick}
			className={cn(baseStyles, className)}
		>
			<span className="font-semibold">{text}</span>
			{children}
		</Button>
	);
}
