import { AlarmClockCheck, CircleCheck, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

export function GetProjectStatusBadge({
	projectStatus,
}: {
	projectStatus: string;
}) {
	switch (projectStatus) {
		case "private":
			return (
				<Badge className="border border-gray-500/30 bg-gray-500/20 px-2 py-1 font-semibold text-gray-600 text-xs">
					<Lock className="h-3 w-3" />
					Private
				</Badge>
			);
		case "completed":
			return (
				<Badge className="border border-green-500/30 bg-green-500/20 px-2 py-1 font-semibold text-green-600 text-xs">
					<CircleCheck className="h-3 w-3" />
					Completed
				</Badge>
			);
		case "in-progress":
			return (
				<Badge className="border border-blue-500/30 bg-blue-500/20 px-2 py-1 font-semibold text-blue-600 text-xs">
					<Spinner data-icon="inline-start" className="h-3 w-3" />
					In Progress
				</Badge>
			);
		case "coming-soon":
			return (
				<Badge className="border border-purple-500/30 bg-purple-500/20 px-2 py-1 font-semibold text-purple-600 text-xs">
					<AlarmClockCheck className="h-3 w-3" />
					Coming Soon
				</Badge>
			);
		default:
			return null;
	}
}
