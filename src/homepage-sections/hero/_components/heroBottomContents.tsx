import { ArrowDownIcon, ArrowUpRightIcon, ViewIcon } from "lucide-react";
import Image from "next/image";
import memojiImage from "@/assets/images/memoji-computer.png";
import { Container } from "@/components/ui/Container";
import { PERSONAL_INFO } from "@/constants/personal-info";
import HeroButton from "./HeroButton";

export default function HeroBottomContents() {
	return (
		<Container>
			<div className="flex flex-col items-center">
				<Image
					src={memojiImage}
					className="size-[100px]"
					alt="Person peeking behind from computer"
					width={128}
					height={128}
					fetchPriority="high"
					priority
					sizes="(max-width: 768px) 100px, 100px"
				/>
				<div className="inline-flex items-center gap-4 rounded-lg border border-gray-800 bg-gray-950 px-4 py-1.5">
					<div className="relative size-2.5 rounded-full bg-green-500">
						<div className="absolute inset-0 animate-ping-large rounded-full bg-green-500"></div>
					</div>
					<div className="font-semibold text-sm">
						Available for new projects
					</div>
				</div>
			</div>
			<div className="mx-auto max-w-lg">
				<h1 className="mt-8 text-center font-serif text-3xl tracking-wide md:text-5xl">
					Building Exceptional User Experiences
				</h1>
				<p className="mt-4 text-center text-white/60 md:text-base">
					{PERSONAL_INFO.profile}
				</p>
			</div>
			<div className="relative z-50 mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
				<HeroButton jumpTo="projects" text="My Work">
					<ArrowDownIcon className="size-4" />
				</HeroButton>
				<HeroButton
					href="https://drive.google.com/file/d/16rFYNbRmaBiCcKloCobYp_pHqw0Nd_sL/view?usp=sharing"
					text="My CV"
				>
					<ViewIcon className="size-4" />
				</HeroButton>
				<HeroButton
					jumpTo="contact"
					text="Let's Connect"
					className="max-w-[190px] border border-white bg-white text-gray-900 hover:border-gray-200 hover:bg-gray-100"
				>
					<ArrowUpRightIcon className="size-4" />
				</HeroButton>
			</div>
		</Container>
	);
}
