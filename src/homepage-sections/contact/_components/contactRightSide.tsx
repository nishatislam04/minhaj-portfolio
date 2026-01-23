import Link from "next/link";
import AvailabilityIcon from "@/assets/icons/availability-icon";
import EmailIcon from "@/assets/icons/email-icon";
import GithubIcon from "@/assets/icons/github-icon";
import LocationIcon from "@/assets/icons/location-icon";

import PhoneIcon from "@/assets/icons/phone-icon";
import ResponseTimeIcon from "@/assets/icons/response-time-icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PERSONAL_INFO } from "@/constants/personal-info";
import ContactAdditional from "./contactAdditional";
import ContactSocialLinks from "./contactSoicalLinks";

export default function ContactRightSide() {
	return (
		<div className="flex h-full flex-col space-y-8">
			<div className="grow">
				<Card className="flex h-full flex-col px-2 py-6">
					<CardHeader className="pt-0 pb-8">
						<CardTitle className="text-3xl">Get in Touch</CardTitle>
					</CardHeader>
					<CardContent className="grow px-3">
						<div className="mb-4 space-y-6">
							<div className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-300 hover:border-emerald-500/30">
								<EmailIcon
									className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
									aria-hidden="true"
									focusable="false"
								/>
								<div>
									<h4 className="mb-1 font-semibold text-white">Email</h4>
									<a
										href={`mailto:${PERSONAL_INFO.CONTACT_INFO.email}`}
										className="text-gray-400 underline underline-offset-4 transition-colors duration-200 hover:text-emerald-400"
									>
										{PERSONAL_INFO.CONTACT_INFO.email}
									</a>
								</div>
							</div>
							<div className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-300 hover:border-emerald-500/30">
								<GithubIcon
									className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
									aria-hidden="true"
									focusable="false"
								/>
								<div>
									<h4 className="mb-1 font-semibold text-white">GitHub</h4>
									<Link
										href={PERSONAL_INFO.CONTACT_INFO.github}
										target="_blank"
										rel="noopener noreferrer"
										className="text-gray-400 underline underline-offset-4 transition-colors duration-200 hover:text-emerald-400"
									>
										github.com/nishatislam04
									</Link>
								</div>
							</div>
							<div className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-300 hover:border-emerald-500/30">
								<PhoneIcon
									className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
									aria-hidden="true"
									focusable="false"
								/>
								<div>
									<h4 className="mb-1 font-semibold text-white">Call Me</h4>
									<a
										href={`tel:${PERSONAL_INFO.CONTACT_INFO.phone}`}
										className="text-gray-400 underline underline-offset-4 transition-colors duration-200 hover:text-emerald-400"
									>
										{PERSONAL_INFO.CONTACT_INFO.phone}
									</a>
								</div>
							</div>
							<div className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-300 hover:border-emerald-500/30">
								<LocationIcon
									className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
									aria-hidden="true"
									focusable="false"
								/>
								<div>
									<h4 className="mb-1 font-semibold text-white">Location</h4>
									<a
										href={PERSONAL_INFO.CONTACT_INFO.locationLink}
										target="_blank"
										rel="noopener noreferrer"
										className="text-gray-400 underline underline-offset-4 transition-colors duration-200 hover:text-emerald-400"
									>
										{PERSONAL_INFO.CONTACT_INFO.location}
									</a>
								</div>
							</div>
							<div className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-300 hover:border-emerald-500/30">
								<AvailabilityIcon
									className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
									aria-hidden="true"
									focusable="false"
								/>
								<div>
									<h4 className="mb-1 font-semibold text-white">
										Availability
									</h4>
									<p className="text-gray-400">
										{PERSONAL_INFO.CONTACT_INFO.availability}
									</p>
								</div>
							</div>
							<div className="flex items-start gap-3 rounded-xl border border-gray-700/30 bg-gray-800/30 p-3 transition-all duration-300 hover:border-emerald-500/30">
								<ResponseTimeIcon
									className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
									aria-hidden="true"
									focusable="false"
								/>
								<div>
									<h4 className="mb-1 font-semibold text-white">
										Response Time
									</h4>
									<p className="text-gray-400">Usually within 24 hours</p>
								</div>
							</div>
						</div>
					</CardContent>

					{/* Social Links */}
					<ContactSocialLinks />
				</Card>
			</div>

			{/* Additional Contact Methods */}
			<ContactAdditional />
		</div>
	);
}
