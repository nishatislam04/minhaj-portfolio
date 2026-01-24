"use client";
import dynamic from "next/dynamic";

const ContactForm = dynamic(() => import("./ContactForm"), {
	ssr: false,
	loading: () => <div>Loading...</div>,
});

export function ContactFormShell() {
	return <ContactForm />;
}
