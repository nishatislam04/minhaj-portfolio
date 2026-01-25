"use client";

import Image from "next/image";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import ClockIcon from "@/assets/icons/minified/clock-icon";
import LockIcon from "@/assets/icons/minified/lock-icon";
import PlayIcon from "@/assets/icons/minified/play-icon";
import { Card, CardContent } from "@/components/ui/card";
import { TechBadges } from "@/components/ui/TechBadges";
import type { Project } from "@/types/project";
import { Button } from "../../../components/ui/button";

interface ProjectCardProps {
	project: Project;
	variant?: "compact" | "detailed" | "featured";
	onProjectClick?: (project: Project) => void;
}

export function ProjectCard({
	project,
	variant = "compact",
	onProjectClick,
}: ProjectCardProps) {
	const handleClick = () => {
		onProjectClick?.(project);
	};

	const getStatusBadge = () => {
		switch (project.status) {
			case "in-progress":
				return (
					<div className="flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/20 px-2 py-1 text-blue-300 text-xs">
						<ClockIcon className="h-3 w-3" />
						In Progress
					</div>
				);
			case "coming-soon":
				return (
					<div className="flex items-center gap-1 rounded-full border border-purple-500/30 bg-purple-500/20 px-2 py-1 text-purple-300 text-xs">
						<ClockIcon className="h-3 w-3" />
						Coming Soon
					</div>
				);
			default:
				return null;
		}
	};

	const getActionButton = () => {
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
					className="flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/20 text-white hover:bg-emerald-500/30"
				>
					{project.videoUrl ? (
						<PlayIcon className="h-4 w-4" />
					) : (
						<ArrowUpRightIcon className="h-4 w-4" />
					)}
					{primaryLink.label ||
						(primaryLink.url.includes("github") ? "View Code" : "View Project")}
				</Button>
			);
		}

		return null;
	};

	// Tech badges are rendered via shared component

	if (variant === "featured") {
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
							fill
							className="object-contain object-top"
							priority={project.coverImage?.priority}
							width={project.coverImage?.width || 708}
							height={project.coverImage?.height || 384}
							// sizes="(min-width: 1024px) 50vw, 100vw"
							sizes="(max-width: 768px) 665px, 100vw"
						/>
						<div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

						{/* Status Badge */}
						<div className="absolute top-4 left-4">{getStatusBadge()}</div>

						{/* Action Button Overlay */}
						<div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
							{getActionButton()}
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

	if (variant === "detailed") {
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
							fill
							className={
								project.id === "multi-vendor-ecommerce"
									? "object-cover object-top"
									: "object-cover object-top"
							}
							width={project.coverImage?.width || 708}
							height={project.coverImage?.height || 384}
							sizes="(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw"
						/>
						<div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

						{/* Status Badge */}
						<div className="absolute top-4 left-4">{getStatusBadge()}</div>

						{/* Action Button Overlay */}
						<div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
							{getActionButton()}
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

	// Compact variant (default)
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
				<div className="relative h-48 overflow-hidden">
					<Image
						src={project.coverImage?.src || ""}
						alt={project.coverImage?.alt || ""}
						fill
						className={
							project.id === "multi-vendor-ecommerce"
								? "object-contain object-top"
								: project.id === "org-management-system"
									? "object-contain object-top"
									: "object-cover object-top"
						}
						width={project.coverImage?.width || 708}
						height={project.coverImage?.height || 384}
						sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
					/>
					<div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

					{/* Status Badge */}
					<div className="absolute top-4 left-4">{getStatusBadge()}</div>

					{/* Action Button Overlay */}
					<div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
						{getActionButton()}
					</div>
				</div>

				<CardContent className="space-y-4 p-6">
					{/* Header */}
					<div className="flex items-start justify-between gap-4">
						<div>
							<h3 className="mb-1 font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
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
					<p className="line-clamp-2 text-gray-300 text-sm leading-relaxed">
						{project.shortDescription}
					</p>

					{/* Technologies */}
					<div>
						<TechBadges items={project.technologies} limit={3} size="sm" />
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
