import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import { Container } from "@/components/ui/Container";
import { PERSONAL_INFO } from "@/constants/personal-info";
import CurrentYear from "./_components/currentYear";

export default async function Footer() {
	"use cache";
	return (
		<footer className="relative z-20 overflow-x-clip">
			<div className="mask-[radial-gradient(50%_50%_at_bottom_center,black,transparent)] absolute bottom-0 left-1/2 -z-10 h-[300px] w-[1600px] -translate-x-1/2 bg-emerald-300/40"></div>
			<Container>
				<div className="flex flex-col items-center gap-8 border-white/15 border-t py-6 text-sm md:flex-row md:justify-between">
					<CurrentYear />
					<nav className="flex flex-col items-center gap-8 md:flex-row">
						{PERSONAL_INFO.SOCIAL_LINKS.map((link) => {
							return (
								<a
									key={link.name}
									href={link.url}
									target="_blank"
									className="inline-flex items-center gap-1.5"
								>
									<span className="font-semibold">{link.name}</span>
									<ArrowUpRightIcon className="size-4" />
								</a>
							);
						})}
					</nav>
				</div>
			</Container>
		</footer>
	);
}
