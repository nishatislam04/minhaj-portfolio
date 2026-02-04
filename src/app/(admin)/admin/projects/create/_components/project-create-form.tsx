"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { createProject } from "@/actions/project-actions";
import FormCheckbox from "@/components/form/form-checkbox";
import FormInput from "@/components/form/form-input";
import FormSelect from "@/components/form/form-select";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import FormTextArea from "@/components/form/form-textarea";
import useAdminForm from "@/hooks/use-admin-form";
import {
	PROJECT_STATUS_OPTIONS,
	type ProjectFormInput,
	ProjectFormSchema,
} from "@/schema/project-schema";

const STATUS_OPTIONS = PROJECT_STATUS_OPTIONS.map((value) => ({
	value,
	label:
		value === "in-progress"
			? "In progress"
			: value.charAt(0).toUpperCase() + value.slice(1).replace("-", " "),
}));

function buildCreateDefaults(): ProjectFormInput {
	return {
		id: undefined,
		slug: "",
		title: "",
		company: "",
		year: "",
		status: "completed",
		category: "",
		shortDescription: "",
		fullDescription: "",
		featured: false,
		priority: "0",
		sortOrder: "0",
		isPrivate: false,
		isComingSoon: false,
	};
}

export function ProjectCreateForm() {
	const form = useForm<ProjectFormInput>({
		mode: "onBlur",
		resolver: zodResolver(ProjectFormSchema),
		defaultValues: buildCreateDefaults(),
	});

	const { handleSubmit, isDirty, isSubmitting } = useAdminForm({
		form,
		action: (data) => createProject(data),
		resetOnSuccess: false,
		onSuccess: (result, { router }) => {
			toast.success(result.data?.message ?? "Project created successfully");
			router.push("/admin/projects");
		},
		onError: (result, { form }) => {
			form.setError("root", {
				message:
					result.message ??
					"An error occurred while creating the project. Please try again.",
			});
		},
	});

	return (
		<form onSubmit={handleSubmit} className="space-y-10">
			{/* BASIC INFO */}
			<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
				<div className="space-y-1">
					<h3 className="font-semibold text-gray-100 text-lg">
						Basic information
					</h3>
					<p className="max-w-2xl text-gray-400 text-sm">
						Title, company, and year power the public listing cards and project
						grid.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-2">
					<Controller
						name="title"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Project title"
								className="mb-4"
								inputProps={{
									placeholder:
										"Team-Docs - Collaborative Documentation Platform",
									autoComplete: "off",
								}}
							/>
						)}
					/>

					<Controller
						name="company"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Company / client name"
								className="mb-4"
								inputProps={{
									placeholder: "Personal project or client name",
									autoComplete: "off",
								}}
							/>
						)}
					/>

					<Controller
						name="year"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Year label"
								className="mb-4"
								inputProps={{
									placeholder: "2024 or 2024–2025",
									autoComplete: "off",
								}}
							/>
						)}
					/>

					<Controller
						name="status"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormSelect
								field={field}
								fieldState={fieldState}
								label="Status"
								options={STATUS_OPTIONS}
								selectPlaceholder="Select status"
								className="mb-4"
							/>
						)}
					/>
				</div>

				<Controller
					name="slug"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="URL slug (optional)"
							className="mb-2"
							inputProps={{
								placeholder: "team-docs-platform",
								autoComplete: "off",
							}}
							description="If left blank, a slug will be generated from the title. This is used in URLs and should be stable."
						/>
					)}
				/>
			</section>

			{/* CLASSIFICATION & COPY */}
			<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
				<div className="space-y-1">
					<h3 className="font-semibold text-gray-100 text-lg">
						Classification & copy
					</h3>
					<p className="max-w-2xl text-gray-400 text-sm">
						Category is a free-form label (for example, "SaaS Platform",
						"Internal Tool", or "Education Management"). It is not enforced as
						an enum so you can evolve your groupings over time.
					</p>
				</div>

				<Controller
					name="category"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Category"
							className="mb-6 max-w-md"
							inputProps={{
								placeholder: "SaaS Platform, Client Project, Internal Tool",
								autoComplete: "off",
							}}
							description="Used to group projects visually in the public UI. Keep it concise and human-friendly."
						/>
					)}
				/>

				<div className="grid gap-6 md:grid-cols-2">
					<Controller
						name="shortDescription"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormTextArea
								field={field}
								fieldState={fieldState}
								label="Short description"
								className="mb-4"
								textareaProps={{
									placeholder:
										"One or two sentences that summarize the project for cards.",
									rows: 4,
									autoComplete: "off",
								}}
							/>
						)}
					/>

					<Controller
						name="fullDescription"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormTextArea
								field={field}
								fieldState={fieldState}
								label="Full description"
								className="mb-4"
								textareaProps={{
									placeholder:
										"Long-form case study style description. You can keep this high-level for now.",
									rows: 6,
									autoComplete: "off",
								}}
							/>
						)}
					/>
				</div>
			</section>

			{/* FLAGS & ORDERING */}
			<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
				<div className="space-y-1">
					<h3 className="font-semibold text-gray-100 text-lg">
						Visibility & ordering
					</h3>
					<p className="max-w-2xl text-gray-400 text-sm">
						Featured and ordering fields control how this project appears in
						your portfolio grid. Private projects are kept in admin but can be
						hidden from the public site.
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-2">
					<div className="space-y-4">
						<Controller
							name="featured"
							control={form.control}
							render={({ field, fieldState }) => (
								<FormCheckbox
									field={field}
									fieldState={fieldState}
									label="Featured project"
									checkboxLabel="Highlight this project in the featured section."
									className="mb-2"
								/>
							)}
						/>

						<Controller
							name="isPrivate"
							control={form.control}
							render={({ field, fieldState }) => (
								<FormCheckbox
									field={field}
									fieldState={fieldState}
									label="Private project"
									checkboxLabel="Keep this project hidden from the public portfolio."
									className="mb-2"
								/>
							)}
						/>

						<Controller
							name="isComingSoon"
							control={form.control}
							render={({ field, fieldState }) => (
								<FormCheckbox
									field={field}
									fieldState={fieldState}
									label="Coming soon"
									checkboxLabel="Mark this project as coming soon in the UI."
									className="mb-2"
								/>
							)}
						/>
					</div>

					<div className="grid gap-6 md:grid-cols-2">
						<Controller
							name="priority"
							control={form.control}
							render={({ field, fieldState }) => (
								<FormInput
									field={field}
									fieldState={fieldState}
									label="Priority"
									className="mb-4"
									inputProps={{
										placeholder: "1",
										type: "text",
										autoComplete: "off",
									}}
									description="Higher priority projects can be surfaced more prominently in the UI."
								/>
							)}
						/>

						<Controller
							name="sortOrder"
							control={form.control}
							render={({ field, fieldState }) => (
								<FormInput
									field={field}
									fieldState={fieldState}
									label="Sort order"
									className="mb-4"
									inputProps={{
										placeholder: "0",
										type: "text",
										autoComplete: "off",
									}}
									description="Controls the deterministic ordering within the projects list (0 first)."
								/>
							)}
						/>
					</div>
				</div>
			</section>

			<FormServerError form={form} />

			<div className="flex items-center justify-end gap-3 pt-2">
				<FormSubmitButton
					isSubmitting={isSubmitting}
					isDirty={isDirty}
					label="Create project"
					labelChange="Creating..."
				/>
			</div>
		</form>
	);
}
