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
					<p className="mx-auto mt-6 font-mono text-2xl text-gray-400">
						Sorry, the page you are looking for doesn't exist or has been moved.
					</p>
				</div>

				{/* Navigation buttons */}
				<div className="flex flex-col justify-center gap-4 sm:flex-row">
					<Link href="/">
						<Button
							variant="default"
							size="lg"
							className="mt-8 cursor-pointer px-6 py-3 font-mono"
						>
							Go to Homepage
						</Button>
					</Link>
				</div>
			</div>
		</div>
	);
}
