import ArrowUpRightIcon from "@/assets/icons/arrow-up-right-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ContactFormSkeleton() {
	return (
		<Card className="h-fit p-8">
			<div className="space-y-9">
				<h3 className="mb-8 font-bold text-3xl capitalize">
					send me an business email
				</h3>
				<Skeleton className="h-20 rounded-xl bg-gray-800"></Skeleton>
				<Skeleton className="h-20 rounded-xl bg-gray-800"></Skeleton>
				<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
				<Button className="w-full py-5">
					Send Message
					<ArrowUpRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
				</Button>
			</div>
		</Card>
	);
}
