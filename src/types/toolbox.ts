import type { ToolboxCategoryServerInput } from "@/schema/toolbox-schema";

export interface ToolboxItemDTO {
	title: string;
	icon?: string;
	color: string;
}

export interface ToolboxCategoryDTO {
	id: string;
	title: string;
	color: string;
	items: ToolboxItemDTO[];
	isPublic: boolean;
	sortOrder: number;
}

export type ToolboxCategoriesResponse = ToolboxCategoryDTO[];

export interface ToolboxEditFormProps {
	categories: ToolboxCategoryDTO[];
}
