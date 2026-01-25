"use client";

import Image from "next/image";
import type React from "react";
import BunIcon from "@/assets/icons/stacks/bun.png";
import DockerIcon from "@/assets/icons/stacks/docker.png";
import GitIcon from "@/assets/icons/stacks/git.png";
import InertiaIcon from "@/assets/icons/stacks/inertia.png";
// Import all SVG icons
import JavaScriptIcon from "@/assets/icons/stacks/javascript.png";
import LaravelIcon from "@/assets/icons/stacks/laravel.png";
import LaravelReverbIcon from "@/assets/icons/stacks/laravelReverb.png";
import MantineIcon from "@/assets/icons/stacks/mantineUI.png";
import MySQLIcon from "@/assets/icons/stacks/mysql.png";
import NestJSIcon from "@/assets/icons/stacks/nestjs.png";
import NextJSIcon from "@/assets/icons/stacks/nextjs.png";
import PHPIcon from "@/assets/icons/stacks/php.png";
import PostgreSQLIcon from "@/assets/icons/stacks/postgresql.png";
import PrismaIcon from "@/assets/icons/stacks/prisma.png";
import ReactHookFormIcon from "@/assets/icons/stacks/reactHookForm.png";
import ReactIcon from "@/assets/icons/stacks/reactjs.png";
import RedisIcon from "@/assets/icons/stacks/redis.png";
import ResendIcon from "@/assets/icons/stacks/resend.png";
import SASSIcon from "@/assets/icons/stacks/sass.png";
import ShadcnIcon from "@/assets/icons/stacks/shadcnUI.png";
import TailwindCssIcon from "@/assets/icons/stacks/tailwindcss.png";
import TiptapIcon from "@/assets/icons/stacks/tiptap.jpeg";
import TypeScriptIcon from "@/assets/icons/stacks/typescript.png";
import ZodIcon from "@/assets/icons/stacks/zod.png";
import ZustandIcon from "@/assets/icons/stacks/zustand.png";
import { cn } from "@/lib/utils";

interface ToolboxItem {
	readonly title: string;
	readonly icon: string;
}

interface ToolboxRowProps {
	category: {
		readonly id: string;
		readonly title: string;
		readonly color:
			| "emerald"
			| "sky"
			| "violet"
			| "amber"
			| "slate"
			| "rose"
			| "indigo";
		readonly items: readonly ToolboxItem[];
	};
	index: number;
}

const colorSchemes = {
	emerald: {
		titleText: "text-emerald-400",
		iconFill: "fill-emerald-400",
		hoverBg: "hover:bg-emerald-500/10",
		activeBg: "active:bg-emerald-500/20",
		gradientFrom: "from-emerald-400",
		gradientTo: "to-emerald-500",
	},
	sky: {
		titleText: "text-sky-400",
		iconFill: "fill-sky-400",
		hoverBg: "hover:bg-sky-500/10",
		activeBg: "active:bg-sky-500/20",
		gradientFrom: "from-sky-400",
		gradientTo: "to-sky-500",
	},
	violet: {
		titleText: "text-violet-400",
		iconFill: "fill-violet-400",
		hoverBg: "hover:bg-violet-500/10",
		activeBg: "active:bg-violet-500/20",
		gradientFrom: "from-violet-400",
		gradientTo: "to-violet-500",
	},
	amber: {
		titleText: "text-amber-400",
		iconFill: "fill-amber-400",
		hoverBg: "hover:bg-amber-500/10",
		activeBg: "active:bg-amber-500/20",
		gradientFrom: "from-amber-400",
		gradientTo: "to-orange-500",
	},
	slate: {
		titleText: "text-slate-400",
		iconFill: "fill-slate-400",
		hoverBg: "hover:bg-slate-500/10",
		activeBg: "active:bg-slate-500/20",
		gradientFrom: "from-slate-400",
		gradientTo: "to-slate-500",
	},
	rose: {
		titleText: "text-rose-400",
		iconFill: "fill-rose-400",
		hoverBg: "hover:bg-rose-500/10",
		activeBg: "active:bg-rose-500/20",
		gradientFrom: "from-rose-400",
		gradientTo: "to-rose-500",
	},
	indigo: {
		titleText: "text-indigo-400",
		iconFill: "fill-indigo-400",
		hoverBg: "hover:bg-indigo-500/10",
		activeBg: "active:bg-indigo-500/20",
		gradientFrom: "from-indigo-400",
		gradientTo: "to-indigo-500",
	},
} as const;

// Icon mapping
const iconComponents = {
	js: JavaScriptIcon,
	ts: TypeScriptIcon,
	react: ReactIcon,
	nextjs: NextJSIcon,
	nestjs: NestJSIcon,
	php: PHPIcon,
	laravel: LaravelIcon,
	mysql: MySQLIcon,
	postgres: PostgreSQLIcon,
	prisma: PrismaIcon,
	tailwindcss: TailwindCssIcon,
	sass: SASSIcon,
	redis: RedisIcon,
	docker: DockerIcon,
	git: GitIcon,
	zod: ZodIcon,
	zustand: ZustandIcon,
	inertia: InertiaIcon,
	shadcnUI: ShadcnIcon,
	mantineUI: MantineIcon,
	reactHookForm: ReactHookFormIcon,
	tiptap: TiptapIcon,
	laravelReverb: LaravelReverbIcon,
	bun: BunIcon,
	resend: ResendIcon,
} as const;

// Custom icon generator for tools without SVGs
const getCustomIcon = (title: string, colors: any) => {
	const getInitials = (str: string) => {
		const words = str.split(" ");
		if (words.length === 1) return str.charAt(0).toUpperCase();
		if (words.length === 2)
			return (
				words[0].charAt(0).toUpperCase() + words[1].charAt(0).toUpperCase()
			);
		return words[0].charAt(0).toUpperCase() + words[1].charAt(0).toUpperCase();
	};

	const initials = getInitials(title);

	return (
		<div
			className={cn(
				"flex size-10 items-center justify-center rounded-lg bg-linear-to-br font-bold text-white text-xs shadow-lg",
				colors.gradientFrom,
				colors.gradientTo,
			)}
		>
			{initials}
		</div>
	);
};

export default function ToolboxRow({ category, index }: ToolboxRowProps) {
	const colors = colorSchemes[category.color];

	return (
		<div className="group/category mb-20 w-full">
			{/* Category Title */}
			<div className="mb-6 text-center">
				<h3
					className={cn(
						"mb-3 font-bold text-2xl transition-colors duration-300",
						colors.titleText,
					)}
				>
					{category.title}
				</h3>
				{/* Colorful Border Bottom */}
				<div className="flex justify-center">
					<div
						className={cn(
							"h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 ease-out",
							"group-hover/category:w-24",
							colors.gradientFrom,
							colors.gradientTo,
						)}
					/>
				</div>
			</div>

			{/* Horizontal Tools Row */}
			<div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8">
				{category.items.map((item, itemIndex) => {
					const IconComponent =
						iconComponents[item.icon as keyof typeof iconComponents];
					const isRaster =
						typeof IconComponent === "string" ||
						(typeof IconComponent === "object" &&
							IconComponent !== null &&
							"src" in IconComponent);

					return (
						<div
							key={item.title}
							className={cn(
								"flex cursor-pointer flex-col items-center gap-3 rounded-xl px-4 py-2",
								"group transition-all duration-300",
								colors.hoverBg,
								colors.activeBg,
							)}
						>
							{/* Icon */}
							<div className="transition-all duration-300 group-hover:scale-110">
								{IconComponent ? (
									isRaster ? (
										<Image
											src={IconComponent as any}
											alt={item.title}
											width={40}
											height={40}
											className={cn("size-10 select-none object-contain")}
											priority={false}
											unoptimized
											decoding="async"
											loading="lazy"
											sizes="(max-width: 768px) 69px, 48px"
										/>
									) : (
										(() => {
											const SvgComp = IconComponent as React.ComponentType<
												React.SVGProps<SVGSVGElement>
											>;
											return (
												<SvgComp
													className={cn(
														"size-10 select-none transition-transform duration-300",
													)}
												/>
											);
										})()
									)
								) : (
									getCustomIcon(item.title, colors)
								)}
							</div>

							{/* Tool name */}
							<span
								className={cn(
									"text-center font-medium text-sm leading-tight transition-colors duration-300",
									colors.titleText,
									"group-hover:text-white",
								)}
							>
								{item.title}
							</span>
						</div>
					);
				})}
			</div>
		</div>
	);
}
