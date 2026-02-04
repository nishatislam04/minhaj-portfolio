"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteProject } from "@/actions/project-actions";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface ProjectDeleteAlertProps {
	projectId: string;
}

export default function ProjectDeleteAlert({
	projectId,
}: ProjectDeleteAlertProps) {
	const router = useRouter();
	const [, startTransition] = useTransition();

	async function handleDelete() {
		startTransition(async () => {
			const result = await deleteProject(projectId);

			if (!result.success) {
				toast.error(result.message ?? "Failed to delete project");
				return;
			}

			toast.success(result.data.message);
			router.push("/admin/projects");
		});
	}

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button variant="destructive" size="lg" type="button">
					<Trash2 className="mr-2 h-4 w-4" />
					Delete
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Delete this project?</AlertDialogTitle>
					<AlertDialogDescription>
						This action cannot be undone. The project will be removed from your
						admin data and no longer be available once the public Projects section
						reads from the database.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction onClick={handleDelete} className="px-8">
						Yes, delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
