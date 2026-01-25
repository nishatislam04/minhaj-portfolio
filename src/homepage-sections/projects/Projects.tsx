import { Section } from "@/components/ui/Section";
import { PERSONAL_INFO } from "@/constants/personal-info";
import ProjectCTA from "./_components/ProjectCTA";
import { ProjectListingShell } from "./_components/project-listing-shell";
import ProjectHeader from "./_components/projectHeader";
import { useProjectLoadData } from "./_hooks/useProjectLoaderData";

export default function ProjectsSection() {
	const projects = useProjectLoadData(PERSONAL_INFO.portfolioProjects);
	const clientProjects = useProjectLoadData(PERSONAL_INFO.clientProjects);

	return (
		<Section
			id="projects"
			className="relative pb-16 lg:py-24"
			containerSize="xl"
		>
			<div className="relative z-10">
				<ProjectHeader />

				<ProjectListingShell
					projects={projects}
					clientProjectsList={clientProjects}
				/>

				<ProjectCTA />
			</div>
		</Section>
	);
}
