"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { updateUserInfoForm } from "@/actions/user-info-form-actions";
import FormInput from "@/components/form/form-input";
import FormTextArea from "@/components/form/form-textarea";
import { Button } from "@/components/ui/button";
import useAdminForm from "@/hooks/use-admin-form";
import { UserInfoUpdateSchema } from "@/schema/user-info-form-schema";
import AlertResourceDelete from "./alert-resource-delete";

interface UserInfoEditProps {
	user: {
		id: string;
		firstName: string | null;
		lastName: string | null;
		email: string | null;
		title: string | null;
		bio: string | null;
		phone: string | null;
		locationLabel: string | null;
		locationLink: string | null;
		availability: string | null;
	};
}

export default function UserInfoEdit({ user }: UserInfoEditProps) {
	const form = useForm<z.infer<typeof UserInfoUpdateSchema>>({
		mode: "onBlur",
		resolver: zodResolver(UserInfoUpdateSchema),
		defaultValues: {
			id: user.id,
			firstName: user.firstName ?? "",
			lastName: user.lastName ?? "",
			email: user.email ?? "",
			title: user.title ?? "",
			bio: user.bio ?? "",
			phone: user.phone ?? "",
			locationLabel: user.locationLabel ?? "",
			locationLink: user.locationLink ?? "",
			availability: user.availability ?? "",
		},
	});

	const { handleSubmit, isDirty, isSubmitting } = useAdminForm({
		form,
		action: (data) => updateUserInfoForm(data),
		onSuccess: (result, { router }) => {
			toast.success(result.data?.message ?? result.message);
			router.refresh();
		},
		onError: (result) => {
			form.setError("root", {
				message:
					result.message ?? "An error occurred while saving. Please try again.",
			});
		},
	});

	return (
		<div className="space-y-6">
			<div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
				<h2 className="h-full self-center font-semibold text-3xl text-emerald-300/90 capitalize">
					User Edit Management
				</h2>

				{/* first alert - asking if they really want to delete this resource */}
				<AlertResourceDelete user={user} />
			</div>

			<form onSubmit={handleSubmit}>
				<Controller
					name="firstName"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="First Name"
							className="mb-8"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							inputProps={{
								placeholder: "Enter your first name",
								autoComplete: "first-name",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="lastName"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Last Name"
							className="mb-8"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							inputProps={{
								placeholder: "Enter your last name",
								autoComplete: "name",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="email"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Email"
							className="mb-8"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							inputProps={{
								placeholder: "Enter your email",
								autoComplete: "email",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="title"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Title"
							className="mb-8 -space-y-1"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							description="Enter your title (Designation)."
							descriptionClassName="text-sm text-gray-400"
							inputProps={{
								placeholder: "Enter your title",
								autoComplete: "title",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="bio"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormTextArea
							field={field}
							fieldState={fieldState}
							label="Bio"
							className="mb-8"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							textareaProps={{
								placeholder: "Enter your bio",
								autoComplete: "bio",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="phone"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Phone Number"
							className="mb-8"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							inputProps={{
								placeholder: "Enter your phone number",
								autoComplete: "phone",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="locationLabel"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Location Label"
							className="mb-8 -space-y-1"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							description="Enter location label (address name)."
							descriptionClassName="text-sm text-gray-400"
							inputProps={{
								placeholder: "Enter location label",
								autoComplete: "location-label",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="locationLink"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Location Link"
							className="mb-8 -space-y-1"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							description="Enter location link(google map link)."
							descriptionClassName="text-sm text-gray-400"
							inputProps={{
								placeholder: "Enter location link",
								autoComplete: "location-link",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				<Controller
					name="availability"
					control={form.control}
					render={({ field, fieldState }) => (
						<FormInput
							field={field}
							fieldState={fieldState}
							label="Available"
							className="mb-8 -space-y-1"
							labelClassName="text-lg text-gray-300/90 -mb-1"
							description="Enter your availability status."
							descriptionClassName="text-sm text-gray-400"
							inputProps={{
								placeholder: "Enter availability",
								autoComplete: "availability",
							}}
							errorClassName="text-red-500 -mt-1"
						/>
					)}
				/>
				{form.formState.errors.root && (
					<div className="mb-8 text-red-500">
						{form.formState.errors.root.message}
					</div>
				)}
				<div className="flex gap-4">
					<Button
						type="submit"
						disabled={isSubmitting || !isDirty}
						className="flex-1"
					>
						{isSubmitting ? "Updating..." : "Update User Info"}
					</Button>
				</div>
			</form>
		</div>
	);
}
