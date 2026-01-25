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
	showFeatured,
}: {
	projects: Project[];
	showFeatured?: boolean;
}) {
	return <ProjectGrid projects={projects} showFeatured={showFeatured} />;
}
