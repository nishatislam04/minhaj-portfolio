// Optimized image dimensions based on Lighthouse report
export const IMAGE_DIMENSIONS = {
	// Profile pictures
	profile: {
		desktop: 256,
		mobile: 388,
		quality: 85,
	},

	// Hero memoji
	memoji: {
		desktop: 128,
		mobile: 174,
		quality: 80,
	},

	// Project cover images
	projectCover: {
		desktop: 708,
		mobile: 388,
		quality: 75,
	},

	// Tech stack icons
	techIcon: {
		desktop: 48,
		mobile: 69,
		quality: 90,
	},

	// Project thumbnails
	projectThumbnail: {
		desktop: 100,
		mobile: 100,
		quality: 85,
	},
} as const;

// Responsive sizes for Next.js Image component
export const RESPONSIVE_SIZES = {
	profile: "(max-width: 768px) 388px, 256px",
	memoji: "(max-width: 768px) 174px, 128px",
	projectCover: "(max-width: 768px) 388px, 708px",
	techIcon: "(max-width: 768px) 69px, 48px",
	projectThumbnail: "(max-width: 768px) 100px, 100px",
} as const;
