import { getAchievements } from "@/actions/achievement-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import AchievementForm from "./_components/achievement-form";

export default async function AchievementPage() {
	const result = await getAchievements();
	const items = result.success ? result.data : [];

	return (
		<AdminPageShell title="Achievements">
			<p className="mb-3 max-w-2xl text-base text-gray-400">
				Each achievement card is made of an info label, a number, and a short
				text description.
			</p>
			<AchievementForm items={items} />
		</AdminPageShell>
	);
}
