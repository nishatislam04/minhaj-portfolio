import { ArrowUpRightIcon, ClockIcon, LockIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";

export function GetProjectActionButton({ project }: { project: Project }) {
	if (project.isPrivate) {
		return (
			<div className="flex items-center gap-2 rounded-lg border border-gray-500/30 bg-gray-500/20 px-3 py-2 text-gray-300 text-sm">
				<LockIcon className="h-4 w-4" />
				Private Project
			</div>
		);
	}

	if (project.status === "coming-soon") {
		return (
			<div className="flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/20 px-3 py-2 text-blue-300 text-sm">
				<ClockIcon className="h-4 w-4" />
				Coming Soon
			</div>
		);
	}

	const primaryLink =
		project.links?.[0] ||
		(project.link && project.link !== "#"
			? { url: project.link, label: "View Project" }
			: null);

	if (primaryLink) {
		return (
			<Button
				size="sm"
				onClick={(e) => {
					e.stopPropagation();
					window.open(primaryLink.url, "_blank");
				}}
				variant="secondary"
				className="cursor-pointer bg-gray-200 text-black hover:bg-gray-100"
			>
				<ArrowUpRightIcon className="h-4 w-4" />
				{primaryLink.label ||
					(primaryLink.url.includes("github") ? "View Source" : "View Project")}
			</Button>
		);
	}

	return null;
}
