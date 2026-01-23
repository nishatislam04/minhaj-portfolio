import { education } from "@/constants/personal-info";

export default function EducationSectionHeader() {
	return (
		<div className="mb-16 text-center">
			<h2 className="heading-2 mb-4">
				My <span className="gradient-text">Education</span>
			</h2>
			<p className="body-large mx-auto max-w-2xl text-gray-400">
				{education[0].description}
			</p>
		</div>
	);
}
