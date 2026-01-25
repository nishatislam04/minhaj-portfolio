import type { Project } from "@/types/project";
import { ProjectCompactView } from "./project-compact-view";
import { ProjectDetailedView } from "./project-detailed-view";
import { ProjectFeaturedView } from "./project-featured-view";

interface ProjectCardProps {
	project: Project;
	variant?: "compact" | "detailed" | "featured";
	onProjectClick?: (project: Project) => void;
}

export function ProjectCard({
	project,
	variant,
	onProjectClick,
}: ProjectCardProps) {
	const handleClick = () => {
		onProjectClick?.(project);
	};

	if (variant === "featured")
		<ProjectFeaturedView project={project} handleClick={handleClick} />;

	if (variant === "detailed")
		<ProjectDetailedView project={project} handleClick={handleClick} />;

	// Compact variant (default)
	return <ProjectCompactView project={project} handleClick={handleClick} />;
}
