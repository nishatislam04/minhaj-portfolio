import type { Project } from "@/types/project";

export function useProjectLoadData(projects: Project[]) {
	return projects.map((project) => ({
		...project,
		slug: project.id,
		coverImage: project.coverImage,
		links: project.links ?? [],
		shortDescription: project.shortDescription || "",
		keyFeatures: project.keyFeatures || [],
		tags: project.tags || [],
		featured: project.featured ?? false,
		priority: project.priority || 1,
		status: project.status || ("completed" as const),
		category: project.category || "Web Application",
	}));
}
