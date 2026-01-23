import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PERSONAL_INFO } from "@/constants/personal-info";

export default function MyStats() {
	return (
		<Section className="z-30 py-4 md:py-8 lg:py-12">
			<Container>
				<div className="grid grid-cols-2 gap-8 border-white/10 border-t pt-12 md:grid-cols-4 lg:pt-20">
					<div className="group text-center">
						<div className="relative">
							<div className="mb-2 block font-black text-4xl text-white drop-shadow-2xl md:text-5xl">
								{PERSONAL_INFO.stats.projectsCompleted}
							</div>
						</div>
						<div className="font-medium text-gray-300 text-sm">
							Projects Completed
						</div>
					</div>

					<div className="group text-center">
						<div className="relative">
							<div className="mb-2 block font-black text-4xl text-white drop-shadow-2xl md:text-5xl">
								{PERSONAL_INFO.stats.technologies}
							</div>
						</div>
						<div className="font-medium text-gray-300 text-sm">
							Technologies
						</div>
					</div>

					<div className="group text-center">
						<div className="relative">
							<div className="mb-2 block font-black text-4xl text-white drop-shadow-2xl md:text-5xl">
								{PERSONAL_INFO.stats.experience}
							</div>
						</div>
						<div className="font-medium text-gray-300 text-sm">
							Years Experience
						</div>
					</div>

					<div className="group text-center">
						<div className="relative">
							<div className="mb-2 block font-black text-4xl text-white drop-shadow-2xl md:text-5xl">
								{PERSONAL_INFO.stats.clientSatisfaction}
							</div>
						</div>
						<div className="font-medium text-gray-300 text-sm">
							Client Satisfaction
						</div>
					</div>
				</div>
			</Container>
		</Section>
	);
}
