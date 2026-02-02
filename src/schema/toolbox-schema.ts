import z from "zod";

export const ToolboxItemClientSchema = z.object({
	title: z.string().min(1, "Item title is required").trim(),
	// Icon is uploaded as a File from the client, transformed to URL on the server
	icon: z.instanceof(File).optional(),
	color: z
		.string()
		.min(1, "Color is required")
		.trim()
		.regex(/^#?[0-9a-fA-F]{3,8}$|^[a-zA-Z]+$/, "Provide a valid color name or hex code"),
});

export const ToolboxItemServerSchema = z.object({
	title: z.string().min(1).trim(),
	// Normalized icon URL or key string
	icon: z.string().min(1).trim().optional(),
	color: z.string().min(1).trim(),
});

export const ToolboxCategoryFormSchema = z.object({
	title: z.string().min(1, "Category title is required").trim(),
	color: z
		.string()
		.min(1, "Category color is required")
		.trim()
		.regex(/^#?[0-9a-fA-F]{3,8}$|^[a-zA-Z]+$/, "Provide a valid color name or hex code"),
	sortOrder: z
		.string()
		.regex(/^\d+$/, "Sort order must be a positive integer")
		.trim(),
	items: z
		.array(ToolboxItemClientSchema)
		.min(1, "Add at least one item to this category"),
});

export const ToolboxFormSchema = z.object({
	categories: z
		.array(ToolboxCategoryFormSchema)
		.min(1, "Add at least one toolbox category"),
});

export type ToolboxItemFormInput = z.infer<typeof ToolboxItemClientSchema>;
export type ToolboxCategoryFormInput = z.infer<typeof ToolboxCategoryFormSchema>;
export type ToolboxFormInput = z.infer<typeof ToolboxFormSchema>;

export const ToolboxItemServerArraySchema = z.array(ToolboxItemServerSchema);

export const ToolboxCategoryServerSchema = z.object({
	title: z.string().min(1).trim(),
	color: z.string().min(1).trim(),
	sortOrder: z.number().int().min(0),
	items: ToolboxItemServerArraySchema,
});

export type ToolboxCategoryServerInput = z.infer<typeof ToolboxCategoryServerSchema>;
