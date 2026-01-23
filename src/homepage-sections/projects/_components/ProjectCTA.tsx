"use client";

import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import { Button } from "@/components/ui/button";

export default function ProjectCTA() {
	return (
		<div className="mt-16 text-center">
			<p className="mb-6 text-gray-400">Interested in working together?</p>
			<Button
				size="lg"
				onClick={() => {
					const element = document.getElementById("contact");
					element?.scrollIntoView({ behavior: "smooth" });
				}}
				className="group rounded-xl px-12 py-6 text-lg"
			>
				Let's Talk
				<ArrowUpRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
			</Button>
		</div>
	);
}
