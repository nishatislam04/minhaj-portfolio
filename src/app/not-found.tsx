import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-900">
			<div className="space-y-6 p-8 text-center">
				{/* 404 Animation */}
				<div className="relative">
					<h1 className="bg-linear-to-r from-emerald-400 to-sky-400 bg-clip-text font-bold text-9xl text-transparent">
						404
					</h1>
					<div className="absolute inset-0 font-bold text-9xl text-emerald-500/10">
						404
					</div>
				</div>

				{/* Error message */}
				<div className="space-y-2">
					<h2 className="font-bold text-3xl text-white">Page Not Found</h2>
					<p className="mx-auto max-w-md text-gray-400">
						Sorry, the page you are looking for doesn't exist or has been moved.
					</p>
				</div>

				{/* Navigation buttons */}
				<div className="flex flex-col justify-center gap-4 sm:flex-row">
					<Link href="/">
						<Button>Go to Homepage</Button>
					</Link>

					<Link href="/#projects">
						<Button variant="secondary">View Projects</Button>
					</Link>
				</div>

				{/* Decorative elements */}
				<div className="mt-12 opacity-20">
					<div className="flex justify-center space-x-4">
						<div className="h-2 w-2 animate-bounce rounded-full bg-emerald-400"></div>
						<div
							className="h-2 w-2 animate-bounce rounded-full bg-sky-400"
							style={{ animationDelay: "0.1s" }}
						></div>
						<div
							className="h-2 w-2 animate-bounce rounded-full bg-emerald-400"
							style={{ animationDelay: "0.2s" }}
						></div>
					</div>
				</div>
			</div>
		</div>
	);
}
