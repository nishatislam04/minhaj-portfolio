// "use cache";
import { type ReactElement, Suspense } from "react";
import { getUserInfo } from "@/actions/user-info-form-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import StraightSkeleton from "../../_components/skeletons/straight-skeleton";
import UserInfoCreate from "./_components/user-info-create";
import UserInfoEdit from "./_components/user-info-edit";

export default async function UserInfoPage(): Promise<ReactElement> {
	const userAlredyExist = await getUserInfo();

	if (userAlredyExist.success && userAlredyExist.data)
		return (
			<Suspense fallback={<StraightSkeleton />}>
				<UserInfoEdit user={userAlredyExist.data} />
			</Suspense>
		);

	return (
		<AdminPageShell
			title="User Create Management"
			description="Fill in your personal information to get started."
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
				<UserInfoCreate />
			</Suspense>
		</AdminPageShell>
	);
}
