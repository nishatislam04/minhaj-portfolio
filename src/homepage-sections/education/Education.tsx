import { Section } from "@/components/ui/Section";
import EducationCard from "./_components/educationCard";
import EducationSectionHeader from "./_components/educationSectionHeader";

export default function EducationSection() {
	return (
		<Section id="education" className="relative">
			<div className="relative z-10">
				{/* Section Header */}
				<EducationSectionHeader />

				{/* Education Cards */}
				<EducationCard />
			</div>
		</Section>
	);
}
