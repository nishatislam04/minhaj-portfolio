"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import {
	type Control,
	Controller,
	useFieldArray,
	useForm,
} from "react-hook-form";
import { toast } from "sonner";
import { updateToolboxCategories } from "@/actions/toolbox-actions";
import FormFileInput from "@/components/form/form-file-input";
import FormInput from "@/components/form/form-input";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import { Button } from "@/components/ui/button";
import useAdminForm from "@/hooks/use-admin-form";
import type { ToolboxFormInput } from "@/schema/toolbox-schema";
import { ToolboxFormSchema } from "@/schema/toolbox-schema";
import type { ToolboxEditFormProps } from "@/types/toolbox";

const DEFAULT_ITEM_COLOR = "#22c55e" as const;

interface EditCategorySectionProps {
	index: number;
	control: Control<ToolboxFormInput>;
}

function EditCategorySection({ index, control }: EditCategorySectionProps) {
	const itemsArray = useFieldArray<
		ToolboxFormInput,
		`categories.${number}.items`,
		"id"
	>({
		name: `categories.${index}.items` as const,
		control,
	});

	function handleAddItem() {
		itemsArray.append({
			title: "",
			icon: undefined,
			color: DEFAULT_ITEM_COLOR,
		});
	}

	return (
		<section className="space-y-6 rounded-2xl border border-white/5 p-6">
			<div className="grid gap-4 md:grid-cols-3">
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
											label="Icon file (existing icon preserved)"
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
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default function ToolboxEditForm({ categories }: ToolboxEditFormProps) {
	const defaultValues: ToolboxFormInput = {
		categories: categories.map((cat) => ({
			title: cat.title,
			color: cat.color,
			sortOrder: String(cat.sortOrder ?? 0),
			items: cat.items.map((item) => ({
				title: item.title,
				color: item.color,
				// We preserve the existing icon URL on the server; no File here.
				icon: undefined,
			})),
		})),
	};

	const form = useForm<ToolboxFormInput>({
		mode: "onBlur",
		resolver: zodResolver(ToolboxFormSchema),
		defaultValues,
	});

	const categoriesArray = useFieldArray({
		name: "categories",
		control: form.control,
	});

	const { handleSubmit, isSubmitting, isDirty } = useAdminForm({
		form,
		action: (data) => updateToolboxCategories(data, categories),
		resetOnSuccess: false,
		onSuccess: (result, { router }) => {
			toast.success(
				result.data?.message ??
					result.message ??
					"Toolbox categories updated successfully",
			);
			router.refresh();
		},
		onError: (result, { form }) => {
			form.setError("root", {
				message:
					result.message ??
					result.data?.message ??
					"Failed to update toolbox categories",
			});
		},
	});

	function addCategory() {
		const maxSort = categoriesArray.fields.reduce((max, field) => {
			const sortOrder = Number(field.sortOrder ?? 0);
			return sortOrder > max ? sortOrder : max;
		}, 0);
		categoriesArray.append({
			title: "",
			color: "emerald",
			sortOrder: String(maxSort + 1),
			items: [
				{
					title: "",
					color: DEFAULT_ITEM_COLOR,
					icon: undefined,
				},
			],
		});
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-8">
			<div className="space-y-6">
				{categoriesArray.fields.map((_, index) => (
					<EditCategorySection
						key={index}
						index={index}
						control={form.control}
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
