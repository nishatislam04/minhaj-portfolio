"use client";

import dynamic from "next/dynamic";
import type { Project } from "@/types/project";
import { ProjectListingSkeleton } from "./project-listings-skeleton";

const ProjectGrid = dynamic(
	() => import("./ProjectGrid").then((mod) => ({ default: mod.ProjectGrid })),
	{
		ssr: false,
		loading: () => <ProjectListingSkeleton />,
	},
);

export function ProjectListingShell({
	projects,
	clientProjectsList,
}: {
	projects: Project[];
	clientProjectsList?: Project[];
}) {
	const sortByPriority = (arr: Project[]) =>
		[...arr].sort((a, b) => {
			const pa = a.priority ?? 999;
			const pb = b.priority ?? 999;
			return pa - pb;
		});

	const featuredProjects = sortByPriority(projects.filter((p) => p.featured));
	const clientProjects = sortByPriority(clientProjectsList ?? []);
	const regularProjects = sortByPriority(projects.filter((p) => !p.featured));
	return (
		<ProjectGrid
			featuredProjects={featuredProjects}
			clientProjects={clientProjects}
			regularProjects={regularProjects}
		/>
	);
}
