import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			new URL("https://bocpfhfy9cvavmed.public.blob.vercel-storage.com/**"),
		],
		formats: ["image/webp", "image/avif"],
		deviceSizes: [360, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
		qualities: [20, 25, 40, 50, 75, 85],
		minimumCacheTTL: 2678400, // 31 days
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	async headers() {
		return [
			{
				source: "/_not-found",
				headers: [
					{
						key: "Cache-Control",
						value: "public, s-maxage=86400, stale-while-revalidate=43200",
					},
				],
			},
			{
				source: "/_error",
				headers: [
					{
						key: "Cache-Control",
						value: "public, s-maxage=86400, stale-while-revalidate=43200",
					},
				],
			},
			{
				source: "/favicon.ico",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
			{
				source: "/favicon.svg",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
			{
				source: "/apple-touch-icon.png",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
		];
	},
	outputFileTracingExcludes: {
		"/*": [
			"old-reference/**/*",
			"deprecated/**/*",
			"backup/**/*",
			"node_modules/.cache/**/*",
		],
		"/api/*": ["temp/**/*", "logs/**/*"],
	},
};

export default nextConfig;
