import { GraduationCapIcon, StarIcon } from "lucide-react";
import { education } from "@/constants/personal-info";

export default function EducationCard() {
	return (
		<div className="mx-auto max-w-3xl">
			{education.map((edu, index) => (
				<div key={edu.institution} className="relative mb-8 last:mb-0">
					{/* Timeline Line */}
					{index < education.length - 1 && (
						<div className="absolute top-24 left-8 h-32 w-0.5 bg-linear-to-b from-emerald-500/50 to-transparent" />
					)}

					{/* Education Card */}
					<div className="group relative rounded-xl border border-gray-700/50 bg-gray-800/50 p-4 transition-all duration-300 hover:border-emerald-500/30 lg:p-8">
						{/* Timeline Dot */}
						<div className="absolute top-16 -left-4 flex h-8 w-8 items-center justify-center rounded-full border-4 border-gray-900 bg-emerald-500 transition-transform duration-300 group-hover:scale-110 lg:top-9">
							<GraduationCapIcon className="h-4 w-4 text-white" />
						</div>

						{/* Main Content */}
						<div className="space-y-12">
							{/* Header: Degree & Institution */}
							<div className="mt-10 text-center lg:mt-0 lg:text-left">
								<h3 className="heading-3 mb-2 text-white transition-colors duration-300 group-hover:text-emerald-400">
									{edu.degree}
								</h3>
								<p className="font-medium text-emerald-400 text-lg">
									{edu.institution}
								</p>
							</div>

							{/* Details: Duration & GPA */}
							<div className="flex flex-col items-center justify-between gap-4 sm:flex-row lg:justify-start lg:gap-6">
								{/* GPA Display */}
								<div className="flex items-center gap-3">
									<span className="font-medium text-gray-400 text-xl">
										GPA:
									</span>
									<div className="font-bold text-2xl text-white">
										{edu.gpa}
										<span className="font-normal text-gray-400 text-lg">
											/{edu.maxGpa}
										</span>
									</div>
								</div>

								{/* Duration Badge */}
								<div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 font-medium text-emerald-400 lg:ml-auto">
									<StarIcon className="h-4 w-4" />
									{edu.duration}
								</div>
							</div>
						</div>

						{/* Decorative Elements */}
						<div className="absolute top-1 right-2 opacity-5 transition-opacity duration-300 group-hover:opacity-10 lg:top-4 lg:right-4">
							<GraduationCapIcon className="h-16 w-16 text-emerald-500" />
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
