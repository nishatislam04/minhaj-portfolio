import { Suspense } from "react";
import { getToolboxCategories } from "@/actions/toolbox-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import SimpleSkeleton from "../../_components/skeletons/simple-skeleton";
import ToolboxCreateForm from "./_components/toolbox-create-form";
import ToolboxEditForm from "./_components/toolbox-edit-form";

export default async function ToolboxPage() {
	const result = await getToolboxCategories();
	const categories = result.success ? result.data : [];

	if (categories.length === 0) {
		return (
			<AdminPageShell
				title="Toolbox"
				description="Manage toolbox categories and the tools shown in each row of the homepage."
			>
				<Suspense
					fallback={
						<SimpleSkeleton
							showHeader={false}
							showHeaderDescription={false}
							showHeaderButton={false}
						/>
					}
				>
					<ToolboxCreateForm />
				</Suspense>
			</AdminPageShell>
		);
	}

	return (
		<AdminPageShell
			title="Toolbox"
			description="Manage toolbox categories and the tools shown in each row of the homepage."
		>
			<ToolboxEditForm categories={categories} />
		</AdminPageShell>
	);
}
