"use client";

import { Card } from "@/components/ui/card";

// Tech stack icons with blue gradient
const TechIcon = ({ icon }: { icon: React.ReactNode }) => {
	return (
		<>
			<div className="size-10">{icon}</div>
			<svg className="absolute size-0" aria-hidden="true">
				<linearGradient id="tech-icon-gradient">
					<stop offset="0%" stopColor="rgb(110 231 183)" />
					<stop offset="100%" stopColor="rgb(56 189 248)" />
				</linearGradient>
			</svg>
		</>
	);
};

export function TechStackCard({
	tech,
}: {
	tech: { name: string; icon: React.ReactNode };
}) {
	return (
		<div>
			<Card
				variant="glass"
				className="group relative overflow-hidden p-4 text-center transition-all duration-300 hover:border-emerald-500/30"
			>
				{/* Subtle infinite background animations */}
				<div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 to-sky-500/5 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

				{/* Enhanced infinite border animations */}
				<div className="absolute inset-0 animate-border-pulse rounded-xl border border-emerald-500/20" />

				{/* Animated border gradient */}
				<div
					className="absolute inset-0 animate-gradient-move rounded-xl opacity-20"
					style={{
						background:
							"linear-gradient(45deg, transparent, rgba(16, 185, 129, 0.1), transparent)",
						backgroundSize: "200% 200%",
					}}
				/>

				{/* Pulsing border highlight */}
				<div className="absolute inset-0 animate-border-color-pulse rounded-xl border-2 border-transparent" />

				{/* Infinite subtle background shimmer */}
				<div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100" />

				<div className="relative z-10">
					<div className="mb-3 flex justify-center transition-transform duration-300 group-hover:scale-110">
						<TechIcon icon={tech.icon} />
					</div>
					<p className="bg-linear-to-r from-emerald-400 to-sky-400 bg-clip-text font-medium text-sm text-transparent transition-all duration-300 group-hover:from-emerald-300 group-hover:to-sky-300">
						{tech.name}
					</p>
				</div>
			</Card>
		</div>
	);
}
