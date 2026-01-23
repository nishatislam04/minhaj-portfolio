import StarIcon from "@/assets/icons/star-icon";

// Words for the tape - matching typical design samples
const tapeWords = [
	"PERFORMANT",
	"ACCESSIBLE",
	"SECURE",
	"INTERACTIVE",
	"SCALABLE",
	"RESPONSIVE",
	"USABLE",
	"RELIABLE",
	"PERFORMANT",
	"ACCESSIBLE",
	"SECURE",
	"INTERACTIVE",
	"SCALABLE",
	"RESPONSIVE",
	"USABLE",
	"RELIABLE",
];

export default async function TapeSection() {
	"use cache";
	return (
		<section className="py-16">
			<div className="-mx-1 -rotate-3 overflow-x-clip bg-linear-to-r from-emerald-300 to-sky-400">
				<div className="mask-[linear-gradient(to_right,transparent,black_10%,black90%,transparent)] flex">
					<div className="flex flex-none animate-move-left gap-4 py-3 pr-4 animation-duration:[30s]">
						{[...new Array(2)].map((_, index) =>
							tapeWords.map((word, wordIndex) => (
								<div
									key={`${word}-${index}-${wordIndex}-${crypto.randomUUID()}`}
									className="inline-flex items-center gap-4"
								>
									<span className="font-extrabold text-gray-900 text-sm uppercase">
										{word}
									</span>
									<StarIcon className="size-6 -rotate-12 text-gray-900" />
								</div>
							)),
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
