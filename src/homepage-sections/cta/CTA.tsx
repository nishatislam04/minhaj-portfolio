import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import CtaHeading from "./_components/ctaHeading";

export default function CTASection() {
	return (
		<Section className="z-30 py-2 pt-12 md:py-4 lg:py-8 lg:pt-20">
			<Container>
				<div className="relative z-0 overflow-hidden rounded-3xl bg-linear-to-r from-emerald-300 to-sky-400 px-10 py-8 text-center text-gray-900 md:text-left">
					{/* Heading */}
					<CtaHeading />
				</div>
			</Container>
		</Section>
	);
}
