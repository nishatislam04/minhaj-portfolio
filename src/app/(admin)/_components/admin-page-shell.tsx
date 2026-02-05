import type { ReactElement, ReactNode } from "react";

interface AdminPageShellProps {
	title: string;
	description?: string;
	className?: string;
	children?: ReactNode;
}

export function AdminPageShell({
	title,
	description,
	className,
	children,
}: AdminPageShellProps): ReactElement {
	return (
		<div className="space-y-6">
			<div>
				<h2 className="mb-8 font-semibold text-3xl text-emerald-300/90 capitalize">
					{title}
				</h2>
				{description ? (
					<p className="mt-2 text-gray-400 text-sm">{description}</p>
				) : null}
			</div>
			{children ? <div className={className}>{children}</div> : null}
		</div>
	);
}
