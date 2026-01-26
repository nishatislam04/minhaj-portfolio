import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export default function FormSubmitButton({
	isSubmitting,
	isDirty,
	label = "save",
	labelChange = "Saving...",
	className = "",
}: {
	isSubmitting: boolean;
	isDirty: boolean;
	label?: string;
	labelChange?: string;
	className?: string;
}) {
	return (
		<Button
			className={cn("cursor-pointer px-18 py-6", className)}
			type="submit"
			disabled={isSubmitting || !isDirty}
		>
			{isSubmitting ? labelChange : label}
		</Button>
	);
}
