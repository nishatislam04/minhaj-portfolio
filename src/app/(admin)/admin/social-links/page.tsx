import { Suspense } from "react";
import { getSocialLinks } from "@/actions/social-links-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import StraightSkeleton from "../../_components/skeletons/straight-skeleton";
import SocialLinksCreate from "./_components/social-links-create";
import SocialLinksEdit from "./_components/social-links-edit";

export default async function SocialLinksPage() {
	const result = await getSocialLinks();

	console.log("social.links.get", result);

	if (result.success && result.data && result.data.length > 0) {
		return (
			<AdminPageShell
				title="Social Links"
				description="Configure and reorder the links that drive visitors to your social profiles."
			>
				<Suspense
					fallback={
						<StraightSkeleton
							showHeader={false}
							showHeaderDescription={false}
							showHeaderButton={false}
							reduceSpacing={true}
						/>
					}
				>
					<SocialLinksEdit socialLinks={result.data} />
				</Suspense>
			</AdminPageShell>
		);
	}
	return (
		<AdminPageShell
			title="Social Links"
			description="Configure and reorder the links that drive visitors to your social profiles."
		>
			<Suspense
				fallback={
					<StraightSkeleton
						showHeader={false}
						showHeaderDescription={false}
						showHeaderButton={false}
						reduceSpacing={true}
					/>
				}
			>
				<SocialLinksCreate />
			</Suspense>
		</AdminPageShell>
	);
}
