"use client";
import { useState } from "react";
import type { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

interface ProjectGridProps {
	projects: Project[];
	clientProjects?: Project[];
	showFeatured?: boolean;
}

export function ProjectGrid({
	projects,
	clientProjects,
	showFeatured = true,
}: ProjectGridProps) {
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);
	const [isModalOpen, setIsModalOpen] = useState(false);

	const sortByPriority = (arr: Project[]) =>
		[...arr].sort((a, b) => {
			const pa = a.priority ?? 999;
			const pb = b.priority ?? 999;
			return pa - pb;
		});

	const featuredProjects = sortByPriority(projects.filter((p) => p.featured));
	const regularProjects = sortByPriority(projects.filter((p) => !p.featured));
	const clientProjectList = sortByPriority(clientProjects ?? []);

	const handleProjectClick = (project: Project) => {
		setSelectedProject(project);
		setIsModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		setSelectedProject(null);
	};

	return (
		<div className="space-y-12">
			{/* Featured Projects Section */}
			{showFeatured && featuredProjects.length > 0 && (
				<div className="mb-12">
					<h3 className="mb-8 flex items-center gap-3 font-semibold text-2xl text-white">
						<span className="h-2 w-2 rounded-full bg-emerald-400"></span>
						Featured Projects
					</h3>
					<div className="grid gap-8 lg:grid-cols-2">
						{featuredProjects.slice(0, 2).map((project, index) => (
							<div key={project.id} className="h-full w-full">
								<ProjectCard
									project={project}
									variant="featured"
									onProjectClick={handleProjectClick}
								/>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Client Projects Section */}
			{clientProjectList.length > 0 && (
				<div className="mb-12">
					<h3 className="mb-8 flex items-center gap-3 font-semibold text-2xl text-white">
						<span className="h-2 w-2 rounded-full bg-emerald-300"></span>
						Client Projects
					</h3>
					<div className="grid gap-8 lg:grid-cols-2">
						{clientProjectList.map((project) => (
							<div key={project.id} className="h-full w-full">
								<ProjectCard
									project={project}
									variant="featured"
									onProjectClick={handleProjectClick}
								/>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Regular Projects Bento Grid */}
			{regularProjects.length > 0 && (
				<div>
					<h3 className="mb-8 flex items-center gap-3 font-semibold text-2xl text-white">
						<span className="h-2 w-2 rounded-full bg-sky-400"></span>
						All Projects
					</h3>
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{regularProjects.map((project, index) => (
							<div
								key={project.id}
								className={`h-full w-full ${index === 0 ? "md:col-span-2 lg:col-span-2" : ""}
                      ${index === 3 ? "lg:col-span-2" : ""}
                    `}
							>
								<ProjectCard
									project={project}
									variant={index === 0 || index === 3 ? "detailed" : "compact"}
									onProjectClick={handleProjectClick}
								/>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Project Detail Modal */}
			<ProjectModal
				project={selectedProject}
				isOpen={isModalOpen}
				onClose={handleCloseModal}
			/>
		</div>
	);
}
