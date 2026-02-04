"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";

import { createProject } from "@/actions/project-actions";
import FormCheckbox from "@/components/form/form-checkbox";
import FormFileInput from "@/components/form/form-file-input";
import FormInput from "@/components/form/form-input";
import FormSelect from "@/components/form/form-select";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import FormTextArea from "@/components/form/form-textarea";
import { Button } from "@/components/ui/button";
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
		// Media defaults
		coverImageFile: undefined,
		coverImageExistingUrl: undefined,
		coverImageAlt: "",
		gallery: [],
		// Taxonomy & narrative defaults
		technologies: [],
		tags: [],
		architecture: [],
		keyFeatures: [],
		results: [],
		challenges: [],
		solutions: [],
	};
}

export function ProjectCreateForm() {
	const form = useForm<ProjectFormInput>({
		mode: "onBlur",
		resolver: zodResolver(ProjectFormSchema),
		defaultValues: buildCreateDefaults(),
	});

	const galleryArray = useFieldArray({
		name: "gallery",
		control: form.control,
	});

	const technologiesArray = useFieldArray({
		name: "technologies",
		control: form.control,
	});

	const tagsArray = useFieldArray({
		name: "tags",
		control: form.control,
	});

	const architectureArray = useFieldArray({
		name: "architecture",
		control: form.control,
	});

	const keyFeaturesArray = useFieldArray({
		name: "keyFeatures",
		control: form.control,
	});

	const resultsArray = useFieldArray({
		name: "results",
		control: form.control,
	});

	const challengesArray = useFieldArray({
		name: "challenges",
		control: form.control,
	});

	const solutionsArray = useFieldArray({
		name: "solutions",
		control: form.control,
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

			{/* MEDIA & STRUCTURED DETAILS */}
			<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
				<div className="space-y-1">
					<h3 className="font-semibold text-gray-100 text-lg">
						Media & details
					</h3>
					<p className="max-w-2xl text-gray-400 text-sm">
						Cover image and gallery screenshots power the visual layout on the
						public projects grid and modal.
					</p>
				</div>

				{/* Cover image upload */}
				<div className="grid gap-6 md:grid-cols-2">
					<Controller
						name="coverImageFile"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormFileInput
								field={field}
								fieldState={fieldState}
								label="Cover image"
								description="Upload a primary cover image for this project."
								inputProps={{ accept: "image/*,image/svg+xml" }}
								className="mb-2"
							/>
						)}
					/>

					<Controller
						name="coverImageAlt"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Cover image alt text (optional)"
								className="mb-2"
								inputProps={{
									placeholder: "High-level description for accessibility",
									autoComplete: "off",
								}}
								description="Used for accessibility and SEO. Keep it concise and human readable."
							/>
						)}
					/>
				</div>

				{/* Gallery images */}
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">
							Gallery images
						</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() =>
								galleryArray.append({
									file: undefined,
									existingUrl: undefined,
									alt: "",
									caption: "",
								})
							}
						>
							Add gallery image
						</Button>
					</div>
					<p className="max-w-2xl text-gray-400 text-xs">
						You can add multiple screenshots. They will be used in detailed
						views and modals.
					</p>

					<div className="space-y-4">
						{galleryArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="space-y-3 rounded-2xl border border-white/5 bg-gray-900/60 p-4"
							>
								<div className="grid gap-4 md:grid-cols-2">
									<Controller
										name={`gallery.${index}.file`}
										control={form.control}
										render={({ field, fieldState }) => (
											<FormFileInput
												field={field}
												fieldState={fieldState}
												label={`Image ${index + 1}`}
												inputProps={{ accept: "image/*,image/svg+xml" }}
											/>
										)}
									/>
									<div className="space-y-2">
										<Controller
											name={`gallery.${index}.alt`}
											control={form.control}
											render={({ field, fieldState }) => (
												<FormInput
													field={field}
													fieldState={fieldState}
													label="Alt text"
													inputProps={{
														placeholder: "Describe this screenshot",
														autoComplete: "off",
													}}
												/>
											)}
										/>
										<Controller
											name={`gallery.${index}.caption`}
											control={form.control}
											render={({ field, fieldState }) => (
												<FormInput
													field={field}
													fieldState={fieldState}
													label="Caption (optional)"
													inputProps={{
														placeholder: "Short label for this view",
														autoComplete: "off",
													}}
												/>
											)}
										/>
									</div>
								</div>
								<div className="flex justify-end">
									<Button
										type="button"
										variant="ghost"
										size="sm"
										onClick={() => galleryArray.remove(index)}
									>
										Remove
									</Button>
								</div>
							</div>
						))}
					</div>
				</div>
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

			{/* STACK & TAXONOMY */}
			<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
				<div className="space-y-1">
					<h3 className="font-semibold text-gray-100 text-lg">
						Stack & taxonomy
					</h3>
					<p className="max-w-2xl text-gray-400 text-sm">
						Technologies, tags, and architecture notes help drive badges and
						future filters for the public projects section.
					</p>
				</div>

				{/* Technologies */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Technologies</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => technologiesArray.append("")}
						>
							Add technology
						</Button>
					</div>
					<div className="space-y-2">
						{technologiesArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="flex items-center gap-3"
							>
								<Controller
									name={`technologies.${index}`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label={index === 0 ? "Technology" : ""}
											className="flex-1"
											inputProps={{
												placeholder: "Next.js 16, PostgreSQL, Prisma ORM",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => technologiesArray.remove(index)}
								>
									Remove
								</Button>
							</div>
						))}
					</div>
				</div>

				{/* Tags */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Tags</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => tagsArray.append("")}
						>
							Add tag
						</Button>
					</div>
					<div className="space-y-2">
						{tagsArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="flex items-center gap-3"
							>
								<Controller
									name={`tags.${index}`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label={index === 0 ? "Tag" : ""}
											className="flex-1"
											inputProps={{
												placeholder: "SaaS, Collaboration, Documentation",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => tagsArray.remove(index)}
								>
									Remove
								</Button>
							</div>
						))}
					</div>
				</div>

				{/* Architecture */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Architecture</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => architectureArray.append("")}
						>
							Add architecture note
						</Button>
					</div>
					<div className="space-y-2">
						{architectureArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="flex items-center gap-3"
							>
								<Controller
									name={`architecture.${index}`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label={index === 0 ? "Architecture" : ""}
											className="flex-1"
											inputProps={{
												placeholder:
													"Multi-tenant SaaS, Cache Components, Docker local dev",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => architectureArray.remove(index)}
								>
									Remove
								</Button>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CASE STUDY CONTENT */}
			<section className="space-y-6 rounded-2xl border border-white/5 bg-gray-950/60 p-6">
				<div className="space-y-1">
					<h3 className="font-semibold text-gray-100 text-lg">Case study</h3>
					<p className="max-w-2xl text-gray-400 text-sm">
						Key features, results, challenges, and solutions help tell the full
						story for this project.
					</p>
				</div>

				{/* Key features */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Key features</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => keyFeaturesArray.append("")}
						>
							Add feature
						</Button>
					</div>
					<div className="space-y-2">
						{keyFeaturesArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="flex items-center gap-3"
							>
								<Controller
									name={`keyFeatures.${index}`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label={index === 0 ? "Feature" : ""}
											className="flex-1"
											inputProps={{
												placeholder:
													"TipTap editor, workspace isolation, full-text search",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => keyFeaturesArray.remove(index)}
								>
									Remove
								</Button>
							</div>
						))}
					</div>
				</div>

				{/* Results */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Key results</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() =>
								resultsArray.append({
									title: "",
									description: "",
									impact: "",
									metrics: "",
								})
							}
						>
							Add result
						</Button>
					</div>
					<div className="space-y-4">
						{resultsArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="space-y-2 rounded-2xl border border-white/5 bg-gray-900/60 p-4"
							>
								<Controller
									name={`results.${index}.title`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label="Result title"
											className="flex-1"
											inputProps={{
												placeholder: "Improved onboarding speed by 40%",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Controller
									name={`results.${index}.description`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormTextArea
											field={field}
											fieldState={fieldState}
											label="Description (optional)"
											textareaProps={{
												placeholder:
													"Describe what changed or improved for users or the business.",
												rows: 3,
											}}
										/>
									)}
								/>
								<div className="flex justify-end">
									<Button
										type="button"
										variant="ghost"
										size="sm"
										onClick={() => resultsArray.remove(index)}
									>
										Remove
									</Button>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Challenges */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Challenges</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => challengesArray.append("")}
						>
							Add challenge
						</Button>
					</div>
					<div className="space-y-2">
						{challengesArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="flex items-center gap-3"
							>
								<Controller
									name={`challenges.${index}`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label={index === 0 ? "Challenge" : ""}
											className="flex-1"
											inputProps={{
												placeholder:
													"Legacy data model, performance bottlenecks, unclear UX",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => challengesArray.remove(index)}
								>
									Remove
								</Button>
							</div>
						))}
					</div>
				</div>

				{/* Solutions */}
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<h4 className="font-medium text-gray-100 text-sm">Solutions</h4>
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => solutionsArray.append("")}
						>
							Add solution
						</Button>
					</div>
					<div className="space-y-2">
						{solutionsArray.fields.map((fieldItem, index) => (
							<div
								// eslint-disable-next-line react/no-array-index-key
								key={fieldItem.id}
								className="flex items-center gap-3"
							>
								<Controller
									name={`solutions.${index}`}
									control={form.control}
									render={({ field, fieldState }) => (
										<FormInput
											field={field}
											fieldState={fieldState}
											label={index === 0 ? "Solution" : ""}
											className="flex-1"
											inputProps={{
												placeholder:
													"Refactored to Prisma, added caching and better UX flows",
												autoComplete: "off",
											}}
										/>
									)}
								/>
								<Button
									type="button"
									variant="ghost"
									size="sm"
									onClick={() => solutionsArray.remove(index)}
								>
									Remove
								</Button>
							</div>
						))}
					</div>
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
