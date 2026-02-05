import { Button } from "../ui/button";

export default function FormResetButton({
	isSubmitting,
	isDirty,
	handler,
	className = "px-18 py-6",
}: {
	isSubmitting: boolean;
	isDirty: boolean;
	handler?: () => void;
	className?: string;
}) {
	return (
		<Button
			variant="secondary"
			type="button"
			disabled={isSubmitting || !isDirty}
			onClick={handler}
			className={className}
		>
			Reset
		</Button>
	);
}
