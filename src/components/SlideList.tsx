import { parseSlides } from "@/utils/parse-slides";
import { useMemo } from "react";
import SlideThumbnail from "./SlideThumbnail";

interface SlideListProps {
	html: string;
}

export default function SlideList({ html }: SlideListProps) {
	const { slides, preamble } = useMemo(() => parseSlides(html), [html]);

	if (slides.length === 0) {
		return (
			<div className="flex items-center justify-center h-full text-gray-500 text-sm">
				No slides to preview
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-4 p-4 overflow-y-auto h-full bg-gray-800">
			{slides.map((slide, i) => (
				<SlideThumbnail
					// biome-ignore lint/suspicious/noArrayIndexKey: slides are static content
					key={`slide-${i}`}
					slideHtml={slide}
					preamble={preamble}
					index={i}
				/>
			))}
		</div>
	);
}
