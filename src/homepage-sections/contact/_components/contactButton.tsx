"use client";

import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import { Button } from "@/components/ui/button";

export default function ContactButton({ jumpto }: { jumpto: string }) {
	return (
		<Button
			variant="ghost"
			className="inline-flex h-12 w-max items-center gap-2 rounded-xl border border-gray-900 bg-gray-900 px-6 text-white"
			onClick={() => {
				const element = document.getElementById(jumpto);
				if (element) {
					element.scrollIntoView({ behavior: "smooth" });
				}
			}}
		>
			<span className="font-semibold">Contact Me</span>
			<ArrowUpRightIcon className="size-4" />
		</Button>
	);
}
