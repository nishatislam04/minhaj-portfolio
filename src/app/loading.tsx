export default function Loading() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-900">
			<div className="space-y-4 text-center">
				{/* Animated logo/spinner */}
				<div className="relative mx-auto h-16 w-16">
					<div className="absolute inset-0 rounded-full border-4 border-emerald-500/20"></div>
					<div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-emerald-500"></div>
				</div>

				{/* Loading text */}
				<div className="space-y-2">
					<h2 className="font-semibold text-white text-xl">
						Loading Portfolio
					</h2>
					<p className="text-gray-400">
						Please wait while we prepare everything for you...
					</p>
				</div>

				{/* Progress dots */}
				<div className="flex justify-center space-x-2">
					<div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></div>
					<div
						className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"
						style={{ animationDelay: "0.2s" }}
					></div>
					<div
						className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"
						style={{ animationDelay: "0.4s" }}
					></div>
				</div>
			</div>
		</div>
	);
}
