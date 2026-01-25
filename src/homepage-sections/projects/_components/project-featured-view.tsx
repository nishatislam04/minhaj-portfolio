import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import TechBadges from "@/components/ui/TechBadges";
import type { Project } from "@/types/project";
import { GetProjectActionButton } from "./get-project-action-button";
import { GetProjectStatusBadge } from "./get-project-status-badge";

export function ProjectFeaturedView({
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
			<Card className="h-full w-full min-w-full overflow-hidden transition-all duration-500 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10">
				{/* Featured Project Image */}
				<div className="relative h-64 overflow-hidden md:h-80">
					<Image
						src={project.coverImage?.src || ""}
						alt={project.coverImage?.alt || ""}
						className="object-contain object-top"
						priority={project.coverImage?.priority}
						width={project.coverImage?.width || 708}
						height={project.coverImage?.height || 384}
						sizes="(min-width: 1024px) 50vw, 100vw"
					/>
					<div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

					{/* Status Badge */}
					<div className="absolute top-4 left-4">
						<GetProjectStatusBadge projectStatus={project.status} />
					</div>

					{/* Action Button Overlay */}
					<div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
						<GetProjectActionButton project={project} />
					</div>
				</div>

				<CardContent className="space-y-4 p-6">
					{/* Header */}
					<div className="relative flex items-start justify-between gap-4">
						<div>
							<h3 className="mb-1 font-semibold text-white text-xl transition-colors duration-300 group-hover:text-emerald-400">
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
						<span className="absolute -top-8 right-0 whitespace-nowrap rounded-full border border-emerald-500/30 bg-linear-to-r from-emerald-500/20 to-sky-500/20 px-3 py-1 font-medium text-emerald-400 text-xs">
							{project.category}
						</span>
					</div>

					{/* Description */}
					<p className="line-clamp-3 text-gray-300 leading-relaxed">
						{project.fullDescription || project.shortDescription}
					</p>

					{/* Key Features */}
					{project.keyFeatures && project.keyFeatures.length > 0 && (
						<div>
							<h4 className="mb-2 font-medium text-sm text-white">
								Key Features
							</h4>
							<ul className="space-y-1">
								{project.keyFeatures.slice(0, 3).map((feature, index) => (
									<li
										key={`${index}-${crypto.randomUUID}`}
										className="flex items-start gap-2 text-gray-400 text-sm"
									>
										<span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400"></span>
										{feature}
									</li>
								))}
								{project.keyFeatures.length > 3 && (
									<li className="text-gray-500 text-sm italic">
										+{project.keyFeatures.length - 3} more features
									</li>
								)}
							</ul>
						</div>
					)}

					{/* Technologies */}
					<div>
						<h4 className="mb-2 font-medium text-sm text-white">
							Technologies
						</h4>
						<TechBadges items={project.technologies} limit={6} size="sm" />
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
