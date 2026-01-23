import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	reactCompiler: true,
	images: {
		formats: ["image/webp", "image/avif"],
		deviceSizes: [360, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
		qualities: [20, 25, 50, 75],
	},
	cacheComponents: true,
	experimental: {
		authInterrupts: true,
		viewTransition: true,
		browserDebugInfoInTerminal: {
			depthLimit: 5,
			edgeLimit: 100,
		},
	},
	turbopack: {
		rules: {
			"*.svg": {
				loaders: [
					{
						loader: "@svgr/webpack",
						options: {
							icon: true,
							svgo: true,
							svgoConfig: {
								plugins: [
									{
										name: "preset-default",
										params: {
											overrides: {
												removeViewBox: false, // 👈 Needed for responsiveness
											},
										},
									},
								],
							},
						},
					},
				],
				as: "*.js", // Treat output as JS component
			},
		},
	},
};

export default nextConfig;
