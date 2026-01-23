import type { ReactNode } from "react";
import { fontClassName } from "./fonts";
import "./globals.css";

export default function RootLayout({
	children,
}: Readonly<{
	children: ReactNode;
}>) {
	return (
		<html lang="en" className={fontClassName}>
			<body>{children}</body>
		</html>
	);
}
