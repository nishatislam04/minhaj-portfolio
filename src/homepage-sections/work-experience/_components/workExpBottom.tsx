import { BriefcaseIcon } from "lucide-react";

export default function WorkExperienceBottom() {
	return (
		<div className="mt-16 text-center">
			<div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-linear-to-r from-emerald-500/10 to-sky-500/10 px-6 py-3">
				<BriefcaseIcon className="h-5 w-5 text-emerald-400" />
				<span className="font-medium text-emerald-400">
					Growing Professional Experience
				</span>
			</div>
		</div>
	);
}
