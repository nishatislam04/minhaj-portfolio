"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import {
	type Control,
	Controller,
	useFieldArray,
	useForm,
} from "react-hook-form";
import { toast } from "sonner";
import { createToolboxCategories } from "@/actions/toolbox-actions";
import FormFileInput from "@/components/form/form-file-input";
import FormInput from "@/components/form/form-input";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import { Button } from "@/components/ui/button";
import useAdminForm from "@/hooks/use-admin-form";
import type {
	ToolboxCategoryFormInput,
	ToolboxFormInput,
} from "@/schema/toolbox-schema";
import { ToolboxFormSchema } from "@/schema/toolbox-schema";

const DEFAULT_ITEM = { title: "", icon: undefined, color: "#22c55e" } as const;

function buildDefaultCategory(sortOrder = 0): ToolboxCategoryFormInput {
	return {
		title: "",
		color: "emerald",
		sortOrder: String(sortOrder),
		items: [
			{
				...DEFAULT_ITEM,
			},
		],
	};
}

const DEFAULT_VALUES: ToolboxFormInput = {
	categories: [buildDefaultCategory(0)],
};

interface CategorySectionProps {
	index: number;
	field: { id: string; sortOrder?: string };
	control: Control<ToolboxFormInput>;
	onRemoveCategory: () => void;
}

function CategorySection({
	index,
	field,
	control,
	onRemoveCategory,
}: CategorySectionProps) {
	const itemsArray = useFieldArray<
		ToolboxFormInput,
		`categories.${number}.items`,
		"id"
	>({
		name: `categories.${index}.items` as const,
		control,
	});

	function handleAddItem() {
		itemsArray.append({ ...DEFAULT_ITEM });
	}

	function handleRemoveItem(itemIndex: number) {
		if (itemsArray.fields.length <= 1) return;
		itemsArray.remove(itemIndex);
	}

	return (
		<section
			key={field.id}
			className="space-y-6 rounded-2xl border border-white/5 p-6"
		>
			<div className="flex items-start justify-between gap-4">
				<div className="grid flex-1 gap-4 md:grid-cols-3">
					<Controller
						name={`categories.${index}.title` as const}
						control={control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Category title"
								inputProps={{
									placeholder: "Languages, Frontend, Backend",
									autoComplete: "off",
								}}
							/>
						)}
					/>

					<Controller
						name={`categories.${index}.color` as const}
						control={control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Category color"
								inputProps={{
									type: "text",
									placeholder: "emerald or #22c55e",
									autoComplete: "off",
								}}
							/>
						)}
					/>

					<Controller
						name={`categories.${index}.sortOrder` as const}
						control={control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Sort order"
								inputProps={{
									type: "text",
									autoComplete: "off",
								}}
							/>
						)}
					/>
				</div>

				<Button
					type="button"
					variant="ghost"
					size="icon"
					className="mt-1 text-gray-500 hover:text-red-500"
					onClick={onRemoveCategory}
				>
					<Trash2 className="h-4 w-4" />
				</Button>
			</div>

			<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h3 className="font-semibold text-white">Items in this category</h3>
					<Button
						type="button"
						variant="secondary"
						size="sm"
						className="gap-2"
						onClick={handleAddItem}
					>
						<Plus className="h-4 w-4" />
						Add item
					</Button>
				</div>

				<div className="space-y-4">
					{itemsArray.fields.map((itemField, itemIndex) => (
						<div
							key={itemField.id}
							className="rounded-2xl border border-white/5 p-4"
						>
							<div className="grid items-end gap-4 md:grid-cols-3">
								<Controller
									name={`categories.${index}.items.${itemIndex}.title` as const}
									control={control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label="Item title"
											inputProps={{
												placeholder: "JavaScript, React, Docker",
												autoComplete: "off",
											}}
										/>
									)}
								/>

								<Controller
									name={`categories.${index}.items.${itemIndex}.icon` as const}
									control={control}
									render={({ field, fieldState }) => (
										<FormFileInput
											field={field}
											fieldState={fieldState}
											label="Icon file"
											inputProps={{ accept: "image/*,image/svg+xml" }}
										/>
									)}
								/>

								<Controller
									name={`categories.${index}.items.${itemIndex}.color` as const}
									control={control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label="Item color"
											inputProps={{
												type: "color",
											}}
										/>
									)}
								/>
							</div>

							{itemsArray.fields.length > 1 && (
								<div className="mt-2 flex justify-end">
									<Button
										type="button"
										variant="ghost"
										size="icon"
										className="text-gray-500 hover:text-red-500"
										onClick={() => handleRemoveItem(itemIndex)}
									>
										<Trash2 className="h-4 w-4" />
									</Button>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default function ToolboxCreateForm() {
	const form = useForm<ToolboxFormInput>({
		mode: "onBlur",
		resolver: zodResolver(ToolboxFormSchema),
		defaultValues: DEFAULT_VALUES,
	});

	const categoriesArray = useFieldArray({
		name: "categories",
		control: form.control,
	});

	const { handleSubmit, isSubmitting, isDirty } = useAdminForm({
		form,
		action: (data) => createToolboxCategories(data),
		resetOnSuccess: true,
		onSuccess: (result, { router }) => {
			toast.success(
				result.data?.message ??
					result.message ??
					"Toolbox categories created successfully",
			);
			router.refresh();
		},
		onError: (result, { form }) => {
			form.setError("root", {
				message:
					result.message ??
					result.data?.message ??
					"Failed to create toolbox categories",
			});
		},
	});

	function addCategory() {
		const maxSort = categoriesArray.fields.reduce((max, field) => {
			const sortOrder = Number(field.sortOrder ?? 0);
			return sortOrder > max ? sortOrder : max;
		}, 0);
		categoriesArray.append(buildDefaultCategory(maxSort + 1));
	}

	function removeCategory(index: number) {
		if (categoriesArray.fields.length <= 1) return;
		categoriesArray.remove(index);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-8">
			<div className="space-y-6">
				{categoriesArray.fields.map((categoryField, categoryIndex) => (
					<CategorySection
						key={categoryField.id}
						index={categoryIndex}
						field={categoryField}
						control={form.control}
						onRemoveCategory={() => removeCategory(categoryIndex)}
					/>
				))}
			</div>

			<div className="flex justify-start">
				<Button
					type="button"
					variant="secondary"
					className="gap-2"
					onClick={addCategory}
				>
					<Plus className="h-4 w-4" />
					Add category
				</Button>
			</div>

			<div className="grid w-full grid-cols-3 items-center">
				<div className="flex justify-start">
					<FormServerError form={form} />
				</div>
				<div className="flex justify-center">
					<FormSubmitButton isSubmitting={isSubmitting} isDirty={isDirty} />
				</div>
				<div />
			</div>
		</form>
	);
}
