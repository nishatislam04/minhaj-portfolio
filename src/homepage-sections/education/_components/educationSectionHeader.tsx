import { education } from "@/constants/personal-info";

export default function EducationSectionHeader() {
	return (
		<div className="mb-16 text-center">
			<h2 className="mb-4 font-bold font-sans text-4xl leading-4">
				My <span className="gradient-text">Education</span>
			</h2>
			<p className="body-large mx-auto max-w-2xl text-gray-400">
				{education[0].description}
			</p>
		</div>
	);
}
