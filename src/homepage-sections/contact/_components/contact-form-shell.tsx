"use client";
import dynamic from "next/dynamic";
import { ContactFormSkeleton } from "./contact-form-skeleton";

const ContactForm = dynamic(() => import("./ContactForm"), {
	ssr: false,
	loading: () => <ContactFormSkeleton />,
});

export function ContactFormShell() {
	return <ContactForm />;
}
