import type { ReactElement } from "react";
import { Suspense } from "react";

import { getTapeWords } from "@/actions/tape-word-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import VerySimpleSkeleton from "../../_components/skeletons/very-simple-skeleton";
import TapeWordForm from "./_components/tape-word-form";

export default async function TapePage(): Promise<ReactElement> {
	const result = await getTapeWords();
	const items = result.success ? result.data : [];

	return (
		<AdminPageShell
			title="Tape"
			description="Manage the marquee tape content that delivers ambient brand messaging."
		>
			<Suspense
				fallback={
					<VerySimpleSkeleton
						showHeader={false}
						showHeaderDescription={false}
						showHeaderButton={false}
					/>
				}
			>
				<TapeWordForm items={items} />
			</Suspense>
		</AdminPageShell>
	);
}
