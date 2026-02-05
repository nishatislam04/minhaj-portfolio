import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function ProjectsEmptyState() {
	return (
		<div className="mt-8 rounded-2xl border border-white/10 border-dashed bg-gray-900/60 px-6 py-10 text-center">
			<p className="mb-3 text-base text-gray-300">
				You haven&apos;t added any projects yet.
			</p>
			<p className="mx-auto mb-6 max-w-xl text-gray-500 text-sm">
				Start by creating your first project. You can always refine the details
				later from the edit page.
			</p>
			<Link href="/admin/projects/create">
				<Button type="button" size="lg" className="cursor-pointer">
					Create first project
				</Button>
			</Link>
		</div>
	);
}
