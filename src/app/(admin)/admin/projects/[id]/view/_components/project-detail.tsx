import Image from "next/image";

import type { ProjectDetailDTO } from "@/actions/project-actions";
import { Card } from "@/components/ui/card";

interface ProjectDetailProps {
	project: ProjectDetailDTO;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
	const isPrivate = Boolean(project.isPrivate);
	const isComingSoon = Boolean(project.isComingSoon);

	return (
		<div className="space-y-10">
			<section className="space-y-4 rounded-2xl border border-white/5 bg-gray-950/70 p-6">
				<div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
					<div className="space-y-2">
						<h2 className="text-2xl font-semibold text-gray-100">
							{project.title}
						</h2>
						<p className="text-sm text-gray-400">
							{project.company ?? "Personal project"}
							{project.year ? ` • ${project.year}` : null}
						</p>
						{project.shortDescription ? (
							<p className="max-w-2xl text-sm text-gray-300">
								{project.shortDescription}
							</p>
						) : null}
					</div>

					<div className="flex flex-wrap gap-2">
						{project.status ? (
							<span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
								Status: {project.status}
							</span>
						) : null}
						{project.category ? (
							<span className="inline-flex items-center rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
								{project.category}
							</span>
						) : null}
						{project.featured ? (
							<span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
								Featured
							</span>
						) : null}
						<span className="inline-flex items-center rounded-full bg-gray-800 px-3 py-1 text-xs font-medium text-gray-200">
							Visibility: {isPrivate ? "Private" : "Public"}
						</span>
						{isComingSoon ? (
							<span className="inline-flex items-center rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
								Coming soon
							</span>
						) : null}
					</div>
				</div>

				<div className="grid gap-4 text-xs text-gray-400 md:grid-cols-3">
					<div>
						<p className="text-[11px] uppercase tracking-[0.2em] text-gray-500">
							Slug
						</p>
						<p className="mt-1 font-mono text-sm text-gray-200">
							{project.slug}
						</p>
					</div>
					<div>
						<p className="text-[11px] uppercase tracking-[0.2em] text-gray-500">
							Priority · Sort order
						</p>
						<p className="mt-1 text-sm text-gray-200">
							{project.priority} · {project.sortOrder}
						</p>
					</div>
					<div>
						<p className="text-[11px] uppercase tracking-[0.2em] text-gray-500">
							Last updated
						</p>
						<p className="mt-1 text-sm text-gray-200">
							{project.updatedAt.toLocaleString()}
						</p>
					</div>
				</div>
			</section>

			{project.fullDescription ? (
				<section className="space-y-3 rounded-2xl border border-white/5 bg-gray-950/70 p-6">
					<h3 className="text-base font-semibold text-gray-100">
						Full description
					</h3>
					<p className="whitespace-pre-line text-sm leading-relaxed text-gray-300">
						{project.fullDescription}
					</p>
				</section>
			) : null}

			{project.keyFeatures && project.keyFeatures.length > 0 ? (
				<section className="space-y-3 rounded-2xl border border-white/5 bg-gray-950/70 p-6">
					<h3 className="text-base font-semibold text-gray-100">
						Key features
					</h3>
					<ul className="grid gap-2 text-sm text-gray-300 md:grid-cols-2">
						{project.keyFeatures.map((feature, index) => (
							<li key={index} className="flex items-start gap-2">
								<span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
								<span>{feature}</span>
							</li>
						))}
					</ul>
				</section>
			) : null}

			{project.tags && project.tags.length > 0 ? (
				<section className="space-y-3 rounded-2xl border border-white/5 bg-gray-950/70 p-6">
					<h3 className="text-base font-semibold text-gray-100">
						Tags
					</h3>
					<div className="flex flex-wrap gap-2">
						{project.tags.map((tag) => (
							<span
								key={tag}
								className="inline-flex items-center rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-200"
							>
								{tag}
							</span>
						))}
					</div>
				</section>
			) : null}

			{project.technologies && project.technologies.length > 0 ? (
				<section className="space-y-3 rounded-2xl border border-white/5 bg-gray-950/70 p-6">
					<h3 className="text-base font-semibold text-gray-100">
						Technologies
					</h3>
					<div className="flex flex-wrap gap-2">
						{project.technologies.map((tech, index) => (
							<span
								key={typeof tech === "string" ? tech : `${index}-${tech}`}
								className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300"
							>
								{typeof tech === "string" ? tech : String(tech)}
							</span>
						))}
					</div>
				</section>
			) : null}

			{project.coverImage ? (
				<section className="space-y-3">
					<h3 className="text-base font-semibold text-gray-100">
						Cover image
					</h3>
					<Card className="relative overflow-hidden rounded-2xl border border-white/5 bg-gray-900/80">
						<div className="relative h-64 w-full md:h-80">
							<Image
								src={project.coverImage.src}
								alt={project.coverImage.alt}
								fill
								className="object-cover"
							/>
						</div>
					</Card>
				</section>
			) : null}

			{project.images && project.images.length > 0 ? (
				<section className="space-y-3">
					<h3 className="text-base font-semibold text-gray-100">
						Gallery
					</h3>
					<div className="grid gap-4 md:grid-cols-3">
						{project.images.map((image, index) => (
							<Card
								key={`${image.alt}-${index}`}
								className="overflow-hidden border border-white/5 bg-gray-900/80"
							>
								<div className="relative h-40 w-full">
									<Image
										src={image.src}
										alt={image.alt}
										fill
										className="object-cover"
									/>
								</div>
							</Card>
						))}
					</div>
				</section>
			) : null}
		</div>
	);
}
