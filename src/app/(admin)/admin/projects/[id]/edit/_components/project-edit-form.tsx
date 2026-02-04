"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
	type ProjectDetailDTO,
	updateProject,
} from "@/actions/project-actions";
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
	type ProjectStatus,
} from "@/schema/project-schema";

import ProjectDeleteAlert from "./project-delete-alert";

const STATUS_OPTIONS = PROJECT_STATUS_OPTIONS.map((value) => ({
	value,
	label:
		value === "in-progress"
			? "In progress"
			: value.charAt(0).toUpperCase() + value.slice(1).replace("-", " "),
}));

function buildEditDefaults(project: ProjectDetailDTO): ProjectFormInput {
	return {
		id: project.dbId,
		slug: project.slug ?? "",
		title: project.title,
		company: project.company ?? "",
		year: project.year ?? "",
		status: (project.status as ProjectStatus | undefined) ?? "completed",
		category: project.category ?? "",
		shortDescription: project.shortDescription ?? "",
		fullDescription: project.fullDescription ?? "",
		featured: Boolean(project.featured),
		priority: String(project.priority ?? 0),
		sortOrder: String(project.sortOrder ?? 0),
		isPrivate: Boolean(project.isPrivate),
		isComingSoon: Boolean(project.isComingSoon),
	};
}

export interface ProjectEditFormProps {
	project: ProjectDetailDTO;
}

export function ProjectEditForm({ project }: ProjectEditFormProps) {
	const form = useForm<ProjectFormInput>({
		mode: "onBlur",
		resolver: zodResolver(ProjectFormSchema),
		defaultValues: buildEditDefaults(project),
	});

	const { handleSubmit, isDirty, isSubmitting } = useAdminForm({
		form,
		action: (data) => updateProject(project.dbId, data),
		resetOnSuccess: false,
		onSuccess: (result, { router }) => {
			toast.success(result.data?.message ?? "Project updated successfully");
			router.push("/admin/projects");
		},
		onError: (result, { form }) => {
			form.setError("root", {
				message:
					result.message ??
					"An error occurred while updating the project. Please try again.",
			});
		},
	});

	return (
		<div className="space-y-8">
			<div className="flex items-center justify-between">
				<h2 className="font-semibold text-2xl text-emerald-300/90">
					Edit project
				</h2>
				<ProjectDeleteAlert projectId={project.dbId} />
			</div>

			<form onSubmit={handleSubmit} className="space-y-10">
				<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
					<div className="space-y-1">
						<h3 className="font-semibold text-gray-100 text-lg">
							Basic information
						</h3>
						<p className="max-w-2xl text-gray-400 text-sm">
							Adjust core metadata such as title, company, year, and status.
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
								label="URL slug"
								className="mb-2"
								inputProps={{
									placeholder: "team-docs-platform",
									autoComplete: "off",
								}}
								description="Updating the slug will affect URLs that reference this project on the public site."
							/>
						)}
					/>
				</section>

				<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
					<div className="space-y-1">
						<h3 className="font-semibold text-gray-100 text-lg">
							Classification & copy
						</h3>
						<p className="max-w-2xl text-gray-400 text-sm">
							Category remains a free-form label. You can refine it as your
							portfolio grows without touching the underlying schema.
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

				<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
					<div className="space-y-1">
						<h3 className="font-semibold text-gray-100 text-lg">
							Visibility & ordering
						</h3>
						<p className="max-w-2xl text-gray-400 text-sm">
							Tune how prominently this project appears and whether it should be
							visible on the public site.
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
						label="Save changes"
						labelChange="Saving..."
					/>
				</div>
			</form>
		</div>
	);
}
