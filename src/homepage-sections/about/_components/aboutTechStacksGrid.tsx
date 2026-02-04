import DockerIcon from "@/assets/icons/stacks/minified/docker-icon";
import LaravelIcon from "@/assets/icons/stacks/minified/laravel-icon";
import NextJSIcon from "@/assets/icons/stacks/minified/nextjs-icon";
import PostgreSQLIcon from "@/assets/icons/stacks/minified/postgres-icon";
import PrismaIcon from "@/assets/icons/stacks/minified/prisma-icon";
import TanstackIcon from "@/assets/icons/stacks/minified/tanstack-icon";
import { TechStackCard } from "@/components/ui/TechStackCard";

const techStacks = [
	{
		name: "Next.js",
		icon: <NextJSIcon className="size-10 fill-[url(#tech-icon-gradient)]" />,
	},
	{
		name: "Laravel",
		icon: <LaravelIcon className="size-10 fill-[url(#tech-icon-gradient)]" />,
	},
	{
		name: "Tanstack Start",
		icon: <TanstackIcon className="size-10 fill-[url(#tech-icon-gradient)]" />,
	},
	{
		name: "PostgreSQL",
		icon: (
			<PostgreSQLIcon className="size-10 fill-[url(#tech-icon-gradient)]" />
		),
	},
	{
		name: "Prisma",
		icon: <PrismaIcon className="size-10 fill-[url(#tech-icon-gradient)]" />,
	},
	{
		name: "Docker",
		icon: <DockerIcon className="size-10 fill-[url(#tech-icon-gradient)]" />,
	},
];

export default function AboutTechStacksGrid() {
	return (
		<div className="space-y-6">
			<h3 className="heading-3 text-center">My Stacks</h3>
			<div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
				{techStacks.map((tech) => (
					<TechStackCard key={tech.name} tech={tech} />
				))}
			</div>
		</div>
	);
}
