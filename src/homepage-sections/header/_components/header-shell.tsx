"use client";
import dynamic from "next/dynamic";

const HeaderDynamic = dynamic(() => import("../Header"), {
	ssr: false,
	loading: () => <div>Loading...</div>,
});

export function HeaderShell() {
	return <HeaderDynamic />;
}
