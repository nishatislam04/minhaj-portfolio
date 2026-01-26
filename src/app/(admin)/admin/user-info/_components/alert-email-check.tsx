import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function AlertEmailCheck({
	onOpenChange,
}: {
	onOpenChange: (open: boolean) => void;
}) {
	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button
					type="button"
					variant="link"
					className="mt-2 -ml-4 cursor-pointer text-emerald-400 text-sm"
				>
					click here to get the password
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle className="font-semibold text-white text-xl">
						Alert
					</AlertDialogTitle>
					<AlertDialogDescription className="text-gray-300">
						this resource deleting password will be sent to your email box.
						Alease check
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter className="flex items-center justify-end p-6">
					<AlertDialogAction
						onClick={() => onOpenChange(false)}
						className="cursor-pointer bg-gray-600"
					>
						OK
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
