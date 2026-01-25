"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const router = useRouter();
	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-900">
			<div className="space-y-6 p-8 text-center">
				<div className="space-y-2">
					<h1 className="py-4 font-serif text-6xl text-white">
						Something went wrong!
					</h1>
					<p className="mx-auto font-mono text-gray-400">
						We apologize for the inconvenience. Please try refreshing the page
						or contact us if the problem persists.
					</p>
				</div>

				<div className="flex flex-col justify-center gap-4 sm:flex-row">
					<Button
						onClick={reset}
						variant="outline"
						className="cursor-pointer px-8 py-6"
					>
						Try again
					</Button>

					<Button
						variant="default"
						onClick={() => router.push("/")}
						className="cursor-pointer px-8 py-6"
					>
						Go to Homepage
					</Button>
				</div>

				{process.env.NODE_ENV === "development" && (
					<details className="mx-auto mt-8 max-w-4xl rounded-lg bg-gray-800 p-4 text-left">
						<summary className="mb-2 cursor-pointer text-gray-300">
							Error Details (Development Only)
						</summary>
						<pre className="mt-4 min-h-60 overflow-auto font-mono text-red-400 text-sm">
							{error.message}
						</pre>
					</details>
				)}
			</div>
		</div>
	);
}
