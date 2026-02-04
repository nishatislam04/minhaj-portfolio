import { BriefcaseIcon } from "lucide-react";
import CalendarIcon from "@/assets/icons/calendar-icon";
import CheckCircleIcon from "@/assets/icons/check-circle-icon";
import MapPinIcon from "@/assets/icons/map-pin-icon";
import { workExperience } from "@/constants/personal-info";

export default function WorkExperienceCard() {
	return (
		<div className="mx-auto max-w-4xl">
			{workExperience.map((exp, index) => (
				<div
					key={exp.achievements.join("-")}
					className="relative mb-8 last:mb-0"
				>
					{/* Timeline Line */}
					{index < workExperience.length - 1 && (
						<div className="absolute top-24 left-8 h-32 w-0.5 bg-linear-to-b from-emerald-500/50 to-transparent" />
					)}

					{/* Experience Card */}
					<div className="group relative rounded-xl border border-gray-700/50 bg-gray-800/50 p-6 transition-all duration-300 hover:border-emerald-500/30 lg:p-8">
						{/* Timeline Dot */}
						<div className="absolute top-6 -left-4 flex h-8 w-8 items-center justify-center rounded-full border-4 border-gray-900 bg-emerald-500 transition-transform duration-300 group-hover:scale-110 lg:top-9">
							<BriefcaseIcon className="h-4 w-4 text-white" />
						</div>

						{/* Main Content */}
						<div className="space-y-8">
							{/* Header: Position & Company */}
							<div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
								<div className="space-y-2">
									<h3 className="heading-3 text-white transition-colors duration-300 group-hover:text-emerald-400">
										{exp.position}
									</h3>
									<p className="font-medium text-emerald-400 text-lg">
										{exp.company}
									</p>
								</div>

								{/* Duration & Type Badge */}
								<div className="-mr-2 flex flex-col gap-3 self-end sm:flex-row">
									<div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 font-medium text-emerald-400 text-sm">
										<CalendarIcon className="h-4 w-4" />
										{exp.duration}
									</div>
									<div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1.5 font-medium text-sky-400 text-sm">
										<MapPinIcon className="h-4 w-4" />
										{exp.type}
									</div>
								</div>
							</div>

							{/* Description */}
							<div className="space-y-8 lg:space-y-6">
								<p className="body-base text-gray-300 leading-relaxed">
									{exp.description}
								</p>

								{/* Achievements */}
								<div className="space-y-3">
									<h4 className="font-semibold text-white">
										Key Achievements:
									</h4>
									<div className="grid gap-3">
										{exp.achievements.map((achievement) => (
											<div
												key={`achievement-${achievement.replace(/\s+/g, "-").slice(0, 20)}`}
												className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-colors duration-300 hover:border-emerald-500/30"
											>
												<CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
												<span className="text-gray-300 text-sm leading-relaxed">
													{achievement}
												</span>
											</div>
										))}
									</div>
								</div>

								{/* Technologies */}
								{/* ! randomly color these */}
								<div className="mt-8 space-y-4">
									<h4 className="font-semibold text-white">
										Technologies Learned:
									</h4>
									<div className="flex flex-wrap gap-2">
										{exp.technologies.map((tech) => (
											<span
												key={`tech-${tech.replace(/\s+/g, "-").toLowerCase()}`}
												className="rounded-full border border-gray-600/50 bg-gray-700/50 px-3 py-1 text-gray-300 text-sm transition-colors duration-300 hover:border-emerald-500/30 hover:text-emerald-400"
											>
												{tech}
											</span>
										))}
									</div>
								</div>
							</div>
						</div>

						{/* Decorative Elements */}
						<div className="absolute top-4 right-2 opacity-5 transition-opacity duration-300 group-hover:opacity-10 lg:top-1 lg:right-4">
							<BriefcaseIcon className="h-16 w-16 text-emerald-500" />
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
