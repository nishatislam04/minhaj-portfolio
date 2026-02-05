import Link from "next/link";
import type { WorkExperienceDTO } from "@/actions/work-experience-actions";
import { Card } from "@/components/ui/card";

type WorkExperienceListingsProps = {
	experiences: WorkExperienceDTO[];
};

export default function WorkExperienceListings({
	experiences,
}: WorkExperienceListingsProps) {
	return (
		<div className="space-y-8">
			<section className="space-y-4">
				{/* header */}
				<div className="flex items-start justify-between gap-4">
					<div>
						<h3 className="font-semibold text-gray-100 text-lg">
							Existing experiences
						</h3>
						<p className="mt-1 text-gray-400 text-sm">
							Click on any card to edit its details.
						</p>
					</div>

					<Link href="/admin/work-experience/create">
						<button
							type="button"
							className="rounded-xl bg-emerald-600 px-6 py-3 font-medium text-sm text-white transition-colors duration-200 hover:bg-emerald-700"
						>
							Add new work experience
						</button>
					</Link>
				</div>

				<div className="space-y-3">
					{experiences.map((exp) => (
						<Link key={exp.id} href={`/admin/work-experience/${exp.id}/edit`}>
							<Card className="relative flex cursor-pointer flex-col gap-2 rounded-2xl border border-white/5 bg-gray-900/80 px-4 py-4 transition-colors duration-200 hover:border-emerald-400/40 hover:bg-emerald-500/5">
								<div className="flex items-start justify-between gap-3">
									<div>
										<p className="font-semibold text-emerald-300 text-sm">
											{exp.position}
										</p>
										<p className="text-gray-300 text-sm">{exp.company}</p>
									</div>
									<p className="text-right text-gray-400 text-xs">
										{exp.durationLabel ?? ""}
										<br />
										<span className="text-[11px] text-gray-500">
											{exp.location}
										</span>
									</p>
								</div>
								{exp.description ? (
									<p className="mt-1 line-clamp-2 text-gray-400 text-xs">
										{exp.description}
									</p>
								) : null}
							</Card>
						</Link>
					))}
				</div>
			</section>
		</div>
	);
}
