import z from "zod";

export const PROJECT_STATUS_OPTIONS = [
	"completed",
	"in-progress",
	"maintenance",
	"archived",
	"private",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUS_OPTIONS)[number];

/**
 * Client-side form schema for creating/updating portfolio projects in admin.
 *
 * - Numeric fields (priority, sortOrder) are modeled as strings in the form and
 *   converted to numbers on the server.
 * - Optional text fields accept empty strings, which are normalized to null/undefined
 *   in server actions.
 * - File inputs (cover image + gallery) are represented as File instances and
 *   normalized to Blob URLs in server actions before persisting.
 */
export const ProjectFormSchema = z.object({
	id: z.string().optional(),
	// Slug is optional in the form. When empty, the server will derive it from the title.
	slug: z
		.string()
		.trim()
		.min(3, "Slug must be at least 3 characters")
		.max(100, "Slug must be at most 100 characters")
		.regex(/^[a-z0-9-]+$/, {
			message:
				"Slug can only contain lowercase letters, numbers, and hyphens (e.g. team-docs-platform)",
		})
		.optional()
		.or(z.literal("")),

	title: z.string().trim().min(1, "Project title is required"),

	company: z
		.string()
		.trim()
		.max(120, "Company name must be at most 120 characters")
		.optional()
		.or(z.literal("")),

	year: z
		.string()
		.trim()
		.max(20, "Year label must be at most 20 characters")
		.optional()
		.or(z.literal("")),

	status: z.enum(PROJECT_STATUS_OPTIONS).optional(),

	category: z
		.string()
		.trim()
		.max(100, "Category must be at most 100 characters")
		.optional()
		.or(z.literal("")),

	shortDescription: z
		.string()
		.trim()
		.max(280, "Short description must be at most 280 characters")
		.optional()
		.or(z.literal("")),

	fullDescription: z
		.string()
		.trim()
		.max(4000, "Full description must be at most 4000 characters")
		.optional()
		.or(z.literal("")),

	featured: z.boolean().default(false),

	priority: z
		.string()
		.trim()
		.default("0")
		.refine(
			(value) => value === "" || !Number.isNaN(Number.parseInt(value, 10)),
			{
				message: "Priority must be a number",
			},
		),

	sortOrder: z
		.string()
		.trim()
		.default("0")
		.refine(
			(value) => value === "" || !Number.isNaN(Number.parseInt(value, 10)),
			{
				message: "Sort order must be a number",
			},
		),

	isPrivate: z.boolean().default(false),
	isComingSoon: z.boolean().default(false),

	// Media: cover image + gallery
	coverImageFile: z.instanceof(File).optional(),
	coverImageExistingUrl: z.string().url().optional(),
	coverImageAlt: z
		.string()
		.trim()
		.max(200, "Alt text must be at most 200 characters")
		.optional()
		.or(z.literal("")),

	gallery: z
		.array(
			z.object({
				file: z.instanceof(File).optional(),
				existingUrl: z.string().url().optional(),
				alt: z.string().trim().optional().or(z.literal("")),
				caption: z.string().trim().optional().or(z.literal("")),
			}),
		)
		.optional()
		.default([]),

	// Taxonomy & technical metadata
	technologies: z.array(z.string().trim()).optional().default([]),

	tags: z.array(z.string().trim()).optional().default([]),

	architecture: z.array(z.string().trim()).optional().default([]),

	// Case-study narrative fields
	keyFeatures: z.array(z.string().trim()).optional().default([]),

	results: z
		.array(
			z.object({
				title: z.string(),
				description: z.string().optional().or(z.literal("")),
				impact: z.string().optional().or(z.literal("")),
				metrics: z.string().optional().or(z.literal("")),
			}),
		)
		.optional()
		.default([]),

	challenges: z.array(z.string().trim()).optional().default([]),

	solutions: z.array(z.string().trim()).optional().default([]),
});

export type ProjectFormInput = z.infer<typeof ProjectFormSchema>;
