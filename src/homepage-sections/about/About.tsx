import { Section } from "@/components/ui/Section";
import AboutSectionHeader from "./_components/aboutSectionHeader";
import AboutSectionLeftSide from "./_components/aboutSectionLeftSide";
import AboutSectionRightSide from "./_components/aboutSectionRightSide";

export default function AboutSection() {
	return (
		<Section id="about" className="relative">
			<div className="relative z-10">
				{/* <StaggerContainer> */}
				{/* Section header */}
				<AboutSectionHeader />

				<div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
					{/* Left side - Content */}
					<AboutSectionLeftSide />

					{/* Right side - Avatar and Skills */}
					<AboutSectionRightSide />
				</div>
				{/* </StaggerContainer> */}
			</div>
		</Section>
	);
}
