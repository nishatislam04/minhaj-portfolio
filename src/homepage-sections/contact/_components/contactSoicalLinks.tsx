import Link from "next/link";
import GmailIcon from "@/assets/icons/minified/gmail-icon";
import LinkedInIcon from "@/assets/icons/minified/linkedin-icon";
import MessengerIcon from "@/assets/icons/minified/messenger-icon";
import WhatsAppIcon from "@/assets/icons/minified/whatsapp-icon";
import { PERSONAL_INFO } from "@/constants/personal-info";

export default function ContactSocialLinks() {
	return (
		<div className="mt-2 border-gray-700/50 border-t px-4 pt-4">
			<h4 className="mb-4 font-semibold text-white">Connect With Me</h4>
			<div className="grid grid-cols-2 gap-3">
				{PERSONAL_INFO.SOCIAL_LINKS.map((social) => {
					const getIcon = () => {
						switch (social.icon) {
							case "gmail":
								return (
									<GmailIcon
										className="h-5 w-5"
										aria-hidden="true"
										focusable="false"
									/>
								);
							case "linkedin":
								return (
									<LinkedInIcon
										className="h-5 w-5 text-blue-500"
										aria-hidden="true"
										focusable="false"
									/>
								);
							case "whatsapp":
								return (
									<WhatsAppIcon
										className="h-5 w-5 text-green-500"
										aria-hidden="true"
										focusable="false"
									/>
								);
							case "messenger":
								return (
									<MessengerIcon
										className="h-5 w-5 text-blue-400"
										aria-hidden="true"
										focusable="false"
									/>
								);
							default:
								return (
									<GmailIcon
										className="h-5 w-5"
										aria-hidden="true"
										focusable="false"
									/>
								);
						}
					};

					return (
						<Link
							key={social.name}
							href={social.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-center gap-3 rounded-xl border border-gray-700/50 bg-gray-800/50 p-3 transition-all duration-300 hover:border-emerald-500/30"
						>
							{getIcon()}
							<span className="text-gray-300 text-sm transition-colors duration-300 group-hover:text-white">
								{social.name}
							</span>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
