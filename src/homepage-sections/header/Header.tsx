"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

const NAV_ITEMS = [
	{ name: "Home", href: "#home" },
	{ name: "About", href: "#about" },
	{ name: "Projects", href: "#projects" },
	{ name: "Contact", href: "#contact" },
];
export default function Header() {
	const router = useRouter();

	return (
		<div className="fixed top-3 z-20 flex w-full items-center justify-center">
			<nav className="flex gap-1 rounded-full border border-white/15 bg-white/10 p-0.5 backdrop-blur-sm">
				{NAV_ITEMS.map((item, index) => {
					return (
						<Link
							key={item.name}
							href={item.href}
							className={`${index === 3 ? "bg-white text-slate-900! hover:bg-white/70 hover:text-slate-900" : ""} rounded-full px-4 py-1.5 font-sans font-semibold text-sm text-white/70 transition-colors duration-300 hover:bg-white/10 hover:text-white`}
							onDoubleClick={() => {
								if (item.name === "Home") {
									router.push("/admin");
								}
							}}
						>
							{item.name}
						</Link>
					);
				})}
			</nav>
		</div>
	);
}
