"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";

import { upsertTapeWords } from "@/actions/tape-word-actions";
import FormInput from "@/components/form/form-input";
import FormResetButton from "@/components/form/form-reset-button";
import FormSubmitButton from "@/components/form/form-submit-button";
import { Button } from "@/components/ui/button";
import useAdminForm from "@/hooks/use-admin-form";
import {
	type TapeWordsFormInput,
	TapeWordsFormSchema,
} from "@/schema/tape-word-schema";
import type { TapeWordEntry } from "@/types/tape-word";

interface TapeWordFormProps {
	items: TapeWordEntry[];
}

function buildDefaults(items: TapeWordEntry[]): TapeWordsFormInput {
	if (!items.length) {
		return {
			items: [
				{
					id: undefined,
					value: "",
					sortOrder: "0",
				},
			],
		};
	}

	return {
		items: items.map((item) => ({
			id: item.id,
			value: item.value,
			sortOrder: String(item.sortOrder ?? 0),
		})),
	};
}

export default function TapeWordForm({ items }: TapeWordFormProps) {
	const form = useForm<TapeWordsFormInput>({
		mode: "onBlur",
		resolver: zodResolver(TapeWordsFormSchema),
		defaultValues: buildDefaults(items),
	});

	const fieldArray = useFieldArray<TapeWordsFormInput, "items", "id">({
		name: "items",
		control: form.control,
	});

	function handleAddTapeWord() {
		const currentItems = form.getValues("items") ?? [];
		const maxSort = currentItems.reduce((max, item) => {
			const value = Number.parseInt(item.sortOrder, 10);
			if (Number.isNaN(value)) return max;
			return value > max ? value : max;
		}, 0);

		fieldArray.append({
			id: undefined,
			value: "",
			sortOrder: String(maxSort + 1),
		});
	}

	const { handleSubmit, isDirty, isSubmitting } = useAdminForm({
		form,
		action: (data) => upsertTapeWords(data),
		resetOnSuccess: true,
		onSuccess: (result, { router }) => {
			toast.success(result.data?.message ?? "Tape words updated successfully");
			router.refresh();
		},
		onError: (result) => {
			toast.error(result.data?.message ?? "Failed to update tape words");
		},
	});

	return (
		<form onSubmit={handleSubmit} className="space-y-8">
			<section className="space-y-4">
				<div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
					<div>
						<h3 className="font-semibold text-lg text-white">Tape words</h3>
						<p className="max-w-2xl text-gray-400 text-sm">
							These words power the scrolling tape in your hero section. Keep
							them short, impactful, and brand-aligned.
						</p>
					</div>
					<Button
						type="button"
						variant="secondary"
						size="sm"
						className="gap-2"
						onClick={handleAddTapeWord}
					>
						<Plus className="h-4 w-4" />
						Add tape word
					</Button>
				</div>

				<div className="space-y-4">
					{fieldArray.fields.map((fieldItem, index) => (
						<div
							key={fieldItem.id}
							className="space-y-4 rounded-2xl border border-white/5 bg-gray-900/60 p-4"
						>
							<div className="flex items-start justify-between gap-4">
								<div className="grid flex-1 gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
									<Controller
										name={`items.${index}.value`}
										control={form.control}
										render={({ field, fieldState }) => (
											<FormInput
												field={field}
												fieldState={fieldState}
												label="Value"
												inputProps={{ placeholder: "Enter a tape word" }}
											/>
										)}
									/>

									<Controller
										name={`items.${index}.sortOrder`}
										control={form.control}
										render={({ field, fieldState }) => (
											<FormInput
												field={field}
												fieldState={fieldState}
												label="sort order"
												inputProps={{ placeholder: "Enter a sort number" }}
											/>
										)}
									/>
								</div>

								{fieldArray.fields.length > 1 && (
									<Button
										type="button"
										variant="ghost"
										size="icon"
										className="mt-2 text-gray-500 hover:text-red-500"
										onClick={() => fieldArray.remove(index)}
									>
										<Trash2 className="h-4 w-4" />
									</Button>
								)}
							</div>
						</div>
					))}
				</div>
			</section>

			{form.formState.errors.root && (
				<p className="text-red-500 text-sm">
					{form.formState.errors.root.message}
				</p>
			)}

			<div className="flex justify-end gap-3 pt-4">
				<FormResetButton
					isSubmitting={isSubmitting}
					isDirty={isDirty}
					handler={() => form.reset(buildDefaults(items))}
				/>
				<FormSubmitButton isDirty={isDirty} isSubmitting={isSubmitting} />
			</div>
		</form>
	);
}
