"use client";

import { useRef, useState, useTransition } from "react";
import { sendEmail } from "@/actions/SendEmail";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ContactForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [isPending, startTransition] = useTransition();
	const [state, setState] = useState<{
		success: boolean;
		error?: string;
		message?: string;
	} | null>(null);

	// Handle form submission
	const handleSubmit = async (formData: FormData) => {
		startTransition(async () => {
			const result = await sendEmail(null, formData);
			setState(result);

			// Reset form on successful submission
			if (result.success && formRef.current) {
				formRef.current.reset();
			}
		});
	};
	return (
		<Card className="h-fit p-8">
			<form
				ref={formRef}
				action={handleSubmit}
				className="flex h-auto flex-col space-y-6"
			>
				<div className="grow space-y-6">
					<div>
						<h3 className="mb-8 font-bold text-3xl capitalize">
							send me an business email
						</h3>
						<label
							htmlFor="name"
							className="mb-2 block font-medium text-gray-300 text-sm"
						>
							Name
						</label>
						<input
							type="text"
							id="name"
							name="name"
							className="w-full rounded-xl border border-gray-700/50 bg-gray-800/50 px-4 py-3 text-white placeholder-gray-400 transition-all duration-200 focus:border-transparent focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
							placeholder="Please enter your name"
							required
							disabled={isPending}
							suppressHydrationWarning
						/>
					</div>

					<div>
						<label
							htmlFor="email"
							className="mb-2 block font-medium text-gray-300 text-sm"
						>
							Email
						</label>
						<input
							type="email"
							id="email"
							name="email"
							className="w-full rounded-xl border border-gray-700/50 bg-gray-800/50 px-4 py-3 text-white placeholder-gray-400 transition-all duration-200 focus:border-transparent focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
							placeholder="Please enter your email"
							required
							disabled={isPending}
							suppressHydrationWarning
						/>
					</div>

					<div>
						<label
							htmlFor="message"
							className="mb-2 block font-medium text-gray-300 text-sm"
						>
							Message
						</label>
						<textarea
							id="message"
							name="message"
							rows={14}
							className="w-full resize-none rounded-xl border border-gray-700/50 bg-gray-800/50 px-4 py-3 font-mono text-white placeholder-gray-400 transition-all duration-200 focus:border-transparent focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
							placeholder="Please enter your message"
							required
							disabled={isPending}
							suppressHydrationWarning
						/>
					</div>
				</div>

				<div className="pt-2">
					<Button
						type="submit"
						disabled={isPending}
						className="group w-full py-5"
					>
						{isPending ? "Sending..." : "Send Message"}
						{!isPending && (
							<ArrowUpRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
						)}
					</Button>
				</div>

				{/* Success Message */}
				{state?.success && (
					<p className="text-center font-medium text-emerald-400 text-sm">
						{state.message ||
							"Message sent successfully! I'll get back to you soon."}
					</p>
				)}

				{/* Error Message */}
				{state?.error && (
					<p className="text-center font-medium text-red-400 text-sm">
						{state.error}
					</p>
				)}
			</form>
		</Card>
	);
}
