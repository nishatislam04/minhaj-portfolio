"use client";

import dynamic from "next/dynamic";
import type { Project } from "@/types/project";

const ProjectGrid = dynamic(
	() => import("./ProjectGrid").then((mod) => ({ default: mod.ProjectGrid })),
	{
		ssr: false,
		loading: () => <div>Loading...</div>,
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
