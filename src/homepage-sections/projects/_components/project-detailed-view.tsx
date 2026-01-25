import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import TechBadges from "@/components/ui/TechBadges";
import type { Project } from "@/types/project";
import { GetProjectStatusBadge } from "./get-project-status-badge";

export function ProjectDetailedView({
	project,
	handleClick,
}: {
	project: Project;
	handleClick: () => void;
}) {
	return (
		<div
			role="button"
			tabIndex={0}
			className="group block cursor-pointer"
			onClick={handleClick}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					handleClick();
				}
			}}
			aria-label={`View project: ${project.title}`}
			aria-describedby={`project-description-${project.id}`}
		>
			<Card className="h-full overflow-hidden transition-all duration-500 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10">
				{/* Project Image */}
				<div className="relative h-48 overflow-hidden md:h-56">
					<Image
						src={project.coverImage?.src || ""}
						alt={project.coverImage?.alt || ""}
						className="object-fill"
						fill
						sizes="(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw"
					/>
					<div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

					{/* Status Badge */}
					<div className="absolute top-4 left-4">
						<GetProjectStatusBadge projectStatus={project.status} />
					</div>

					{/* Action Button Overlay */}
					<div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
						<GetProjectStatusBadge projectStatus={project.status} />
					</div>
				</div>

				<CardContent className="space-y-4 p-6">
					{/* Header */}
					<div className="flex items-start justify-between gap-4">
						<div>
							<h3 className="mb-1 font-semibold text-lg text-white transition-colors duration-300 group-hover:text-emerald-400">
								{project.title}
							</h3>
							<div className="flex items-center gap-3 text-sm">
								<span className="font-medium text-emerald-400/80">
									{project.company}
								</span>
								<span className="text-gray-500">•</span>
								<span className="text-gray-400">{project.year}</span>
							</div>
						</div>
					</div>

					{/* Description */}
					<p className="line-clamp-3 text-gray-300 text-sm leading-relaxed">
						{project.shortDescription}
					</p>

					{/* Technologies */}
					<div>
						<TechBadges items={project.technologies} limit={4} size="sm" />
					</div>

					{/* Results/Impact */}
					{project.results && project.results.length > 0 && (
						<div>
							<h4 className="mb-2 font-medium text-sm text-white">
								Key Results
							</h4>
							<ul className="space-y-1">
								{project.results.slice(0, 2).map((result, index) => (
									<li
										key={`${index}-${crypto.randomUUID}`}
										className="flex items-start gap-2 text-gray-400 text-xs"
									>
										<span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400"></span>
										{result.title}
									</li>
								))}
							</ul>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
