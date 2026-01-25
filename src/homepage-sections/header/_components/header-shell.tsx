"use client";
import dynamic from "next/dynamic";
import { HeaderSkeleton } from "./header-skeleton";

const HeaderDynamic = dynamic(() => import("../Header"), {
	ssr: false,
	loading: () => <HeaderSkeleton />,
});

export function HeaderShell() {
	return <HeaderDynamic />;
}
