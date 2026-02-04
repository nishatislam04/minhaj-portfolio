import CheckCircleIcon from "@/assets/icons/check-circle-icon";
import { PERSONAL_INFO } from "@/constants/personal-info";

export default function AboutSectionLeftSide() {
	return (
		<div className="space-y-8">
			<div className="space-y-6">
				<p className="body-base text-gray-300 leading-relaxed">
					{PERSONAL_INFO.profile} And always eager to learn new technologies and
					improve my skills.
				</p>

				<p className="body-base text-gray-300 leading-relaxed">
					Have one year of professional experience at{" "}
					{PERSONAL_INFO.workExperience[0].company} as a{" "}
					{PERSONAL_INFO.workExperience[0].position}. I specialize in modern web
					technologies including React, Next.js, and Laravel. I believe in
					writing clean, maintainable code and following best practices.
				</p>
			</div>

			{/* Achievements */}
			<div className="space-y-4">
				<h3 className="heading-3 text-white">Key Highlights</h3>
				<div className="space-y-4">
					{PERSONAL_INFO.achievements.map((achievement, index) => (
						<div
							key={`${achievement.info}-${index}`}
							className="group relative flex items-start gap-3 overflow-hidden rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-500 hover:border-emerald-500/30 hover:bg-gray-800/50"
						>
							{/* Always-on subtle background glow */}
							<div className="absolute inset-0 animate-pulse bg-linear-to-r from-emerald-500/3 to-sky-500/3" />

							{/* Always-on subtle border glow */}
							<div
								className="absolute inset-0 rounded-xl border border-emerald-500/10"
								style={{
									animation: `borderGlow 4s ease-in-out infinite ${index * 0.5}s`,
								}}
							/>

							{/* Enhanced hover animations */}
							<div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 to-sky-500/5 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
							<div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-emerald-500/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

							{/* Always-on shimmer effect */}
							<div
								className="absolute inset-0 bg-linear-to-r from-transparent via-emerald-500/5 to-transparent"
								style={{
									animation: `shimmer 6s linear infinite ${index * 0.8}s`,
								}}
							/>

							<CheckCircleIcon className="relative z-10 mt-0.5 h-5 w-5 shrink-0 text-emerald-400 transition-transform duration-300 group-hover:scale-110" />
							<span className="relative z-10 flex-1 text-gray-300">
								<span className="font-bold text-emerald-400 text-xl transition-colors duration-300 group-hover:text-emerald-300">
									{achievement.number}
								</span>{" "}
								{achievement.text}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
