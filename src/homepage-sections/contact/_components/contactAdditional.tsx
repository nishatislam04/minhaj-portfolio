import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactAdditional() {
	return (
		<Card className="p-2">
			<CardHeader>
				<CardTitle className="px-0">Prefer Other Ways?</CardTitle>
			</CardHeader>
			<CardContent className="space-y-3 px-6 text-sm">
				<p className="text-gray-400">
					📞 Schedule a call to discuss your project
				</p>
				<p className="text-gray-400">💬 Send me a message on LinkedIn</p>
				<p className="text-gray-400">⚡ Quick response within 24 hours</p>
			</CardContent>
		</Card>
	);
}
