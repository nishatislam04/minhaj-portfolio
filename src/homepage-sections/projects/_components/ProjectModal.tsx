"use client";

import Image from "next/image";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import GithubIcon from "@/assets/icons/minified/github-icon";
import PlayIcon from "@/assets/icons/minified/play-icon";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { TechBadges } from "@/components/ui/TechBadges";
import type { Project } from "@/types/project";
import { Button } from "../../../components/ui/button";

interface ProjectModalProps {
	project: Project | null;
	isOpen: boolean;
	onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
	if (!project) return null;

	// Technologies are rendered via shared TechBadges component

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="max-h-[85vh] w-full max-w-[85vw]! overflow-y-auto overflow-x-hidden overscroll-contain border border-white/10 bg-gray-900/95 p-0 sm:rounded-2xl md:max-h-[90vh]">
				{/* Hero Section */}
				<div className="relative h-80 md:h-96 lg:h-112">
					<Image
						src={project.coverImage?.src || ""}
						alt={project.coverImage?.alt || ""}
						fill
						className={"object-contain object-center"}
						priority
					/>
					<div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/50 to-transparent" />

					{/* Project Title Overlay */}
					<div className="absolute right-20 -bottom-28 left-8 w-full">
						<div className="absolute -top-10 right-10 mb-3 flex items-center gap-4">
							<span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-1 font-medium text-emerald-300 text-sm lg:px-4 lg:py-2">
								{project.category}
							</span>
							<span className="rounded-full border border-gray-500/30 bg-gray-500/20 px-2 py-1 text-gray-300 text-sm lg:px-4 lg:py-2">
								{project.year}
							</span>
						</div>
						<DialogTitle className="mb-2 w-fit font-bold font-sans text-2xl text-white md:text-4xl lg:text-5xl">
							{project.title}
						</DialogTitle>
						<p className="w-fit font-medium text-emerald-400 text-lg">
							{project.company}
						</p>
					</div>
				</div>

				{/* Content */}
				<div className="mt-20 space-y-10 p-8 md:p-10 lg:p-12">
					{/* Action Buttons */}
					{project.links && project.links.length > 0 && (
						<div className="flex flex-wrap justify-start gap-3">
							{project.links.map((link, index) => (
								<Button
									key={`${index}-${crypto.randomUUID}`}
									onClick={() => window.open(link.url, "_blank")}
									className="flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/20 text-white hover:bg-emerald-500/30"
								>
									{link.type === "github" ? (
										<GithubIcon className="h-4 w-4" />
									) : link.type === "demo" ? (
										<PlayIcon className="h-4 w-4" />
									) : (
										<ArrowUpRightIcon className="h-4 w-4" />
									)}
									{link.label}
								</Button>
							))}
						</div>
					)}

					{/* Description */}
					<div className="">
						<h2 className="mb-3 font-semibold text-2xl text-white">
							Project Overview
						</h2>
						<p className="max-w-4xl font-sans text-base text-gray-300 leading-relaxed lg:text-lg">
							{project.fullDescription || project.shortDescription}
						</p>
					</div>

					{/* Key Features */}
					{project.keyFeatures && project.keyFeatures.length > 0 && (
						<div>
							<h2 className="mb-6 font-semibold text-2xl text-white">
								Key Features
							</h2>
							<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
								{project.keyFeatures.map((feature, index) => (
									<div
										key={`${index}-${crypto.randomUUID}`}
										className="flex items-start gap-4 rounded-lg border border-gray-700/30 bg-gray-800/30 p-4 transition-colors hover:border-gray-600/50"
									>
										<span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-400"></span>
										<span className="text-gray-300">{feature}</span>
									</div>
								))}
							</div>
						</div>
					)}

					{/* Technologies */}
					<div>
						<h2 className="mb-6 font-semibold text-2xl text-white">
							Technologies Used
						</h2>
						<TechBadges items={project.technologies} size="md" />
					</div>

					{/* Architecture & Technical Details */}
					{(project.architecture ||
						project.challenges ||
						project.solutions) && (
						<div>
							<h2 className="mb-6 font-semibold text-2xl text-white">
								Technical Details
							</h2>
							<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
								{project.architecture && (
									<div className="rounded-xl border border-gray-700/30 bg-gray-800/20 p-6">
										<h3 className="mb-4 flex items-center gap-2 font-medium text-white text-xl">
											<span className="h-2 w-2 rounded-full bg-blue-400"></span>
											Architecture
										</h3>
										<ul className="space-y-3">
											{project.architecture.map((item, index) => (
												<li
													key={`${index}-${crypto.randomUUID}`}
													className="flex items-start gap-3 text-gray-300"
												>
													<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"></span>
													{item}
												</li>
											))}
										</ul>
									</div>
								)}

								{project.challenges && (
									<div className="rounded-xl border border-gray-700/30 bg-gray-800/20 p-6">
										<h3 className="mb-4 flex items-center gap-2 font-medium text-white text-xl">
											<span className="h-2 w-2 rounded-full bg-red-400"></span>
											Challenges
										</h3>
										<ul className="space-y-3">
											{project.challenges.map((item, index) => (
												<li
													key={`${index}-${crypto.randomUUID}`}
													className="flex items-start gap-3 text-gray-300"
												>
													<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400"></span>
													{item}
												</li>
											))}
										</ul>
									</div>
								)}

								{project.solutions && (
									<div className="rounded-xl border border-gray-700/30 bg-gray-800/20 p-6">
										<h3 className="mb-4 flex items-center gap-2 font-medium text-white text-xl">
											<span className="h-2 w-2 rounded-full bg-green-400"></span>
											Solutions
										</h3>
										<ul className="space-y-3">
											{project.solutions.map((item, index) => (
												<li
													key={`${index}-${crypto.randomUUID}`}
													className="flex items-start gap-3 text-gray-300"
												>
													<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400"></span>
													{item}
												</li>
											))}
										</ul>
									</div>
								)}
							</div>
						</div>
					)}

					{/* Results & Impact */}
					{project.results && project.results.length > 0 && (
						<div>
							<h2 className="mb-6 font-semibold text-2xl text-white">
								Results & Impact
							</h2>
							<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
								{project.results.map((result, index) => (
									<div
										key={`${index}-${crypto.randomUUID}`}
										className="rounded-xl border border-emerald-500/20 bg-linear-to-r from-emerald-500/10 to-sky-500/10 p-6 transition-colors hover:border-emerald-500/30"
									>
										<h4 className="mb-3 font-semibold text-lg text-white">
											{result.title}
										</h4>
										{result.impact && (
											<p className="mb-2 font-medium text-emerald-400">
												{result.impact}
											</p>
										)}
										{result.description && (
											<p className="text-gray-300">{result.description}</p>
										)}
									</div>
								))}
							</div>
						</div>
					)}

					{/* Image Gallery Carousel */}
					{project.images && project.images.length > 0 && (
						<Carousel
							opts={{
								align: "start",
								loop: true,
							}}
							orientation="horizontal"
							className="w-full overflow-x-hidden"
						>
							<h2 className="mb-8 font-semibold text-2xl text-white">
								Project Gallery
							</h2>
							<CarouselContent className="mx-1">
								{project.images.map((image, index) => (
									<CarouselItem
										className="md:basis-full lg:basis-full"
										key={`${index}-${crypto.randomUUID}`}
									>
										<div className="relative h-64 w-full overflow-hidden rounded-lg bg-gray-800/20 md:h-80 lg:h-96">
											<Image
												src={image.src}
												alt={image.alt}
												fill
												className="object-contain"
												sizes="(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw"
												priority={index === 0}
											/>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>
							<CarouselPrevious />
							<CarouselNext />
						</Carousel>
					)}

					{/* Video Demo */}
					{project.videoUrl && (
						<div>
							<h2 className="mb-8 font-semibold text-2xl text-white">
								Demo Video
							</h2>
							<div className="aspect-video overflow-hidden rounded-lg border border-gray-700/30">
								<iframe
									src={project.videoUrl}
									title={`${project.title} Demo`}
									className="h-full w-full"
								/>
							</div>
						</div>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
}
