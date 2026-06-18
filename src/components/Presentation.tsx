import SlidePreview from "@/components/SlidePreview";

interface PresentationProps {
	html: string;
	onExit: () => void;
}

export default function Presentation({ html, onExit }: PresentationProps) {
	return (
		<div className="fixed inset-0 z-50 bg-white">
			<SlidePreview html={html} embedded={false} onExit={onExit} />
		</div>
	);
}
