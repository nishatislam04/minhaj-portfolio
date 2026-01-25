import Image from "next/image";
import grainImage from "@/assets/images/grain.jpg";
import { Section } from "@/components/ui/Section";
import HeroBottomContents from "./_components/heroBottomContents";

export default function HeroSection() {
	return (
		<Section
			id="home"
			className="relative z-0 overflow-x-clip py-32 md:py-48 lg:py-60"
		>
			<div className="mask-[linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)] absolute inset-0">
				<div className="absolute inset-0 -z-30 opacity-5">
					<Image
						src={grainImage}
						alt="Grain texture"
						className="object-cover"
						loading="eager"
						decoding="sync"
						placeholder="empty"
						fill
						sizes="(max-width: 768px) 174px, 100vw"
						quality={20}
						preload={true}
					/>
				</div>
			</div>
			<HeroBottomContents />
		</Section>
	);
}
