import Image from "next/image";
import profilePicture from "@/assets/images/profile_picture.png";
import AboutTechStacksGrid from "./aboutTechStacksGrid";

export default function AboutSectionRightSide() {
	return (
		<div className="space-y-8">
			{/* Avatar */}
			<div className="relative">
				<div className="relative mx-auto h-64 w-64 transform transition-transform duration-500 hover:scale-105">
					<div className="absolute inset-0 rounded-full bg-linear-to-br from-emerald-500/20 to-sky-500/20 blur-xl" />
					<div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-gray-800/50">
						<Image
							src={profilePicture}
							alt="About me"
							className="object-contain p-4"
							width={1920}
							height={1080}
							loading="lazy"
							quality={40}
							sizes="(max-width: 768px) 256px, 256px"
						/>
					</div>
				</div>
			</div>

			{/* Tech Stack Grid */}
			<AboutTechStacksGrid />
		</div>
	);
}
