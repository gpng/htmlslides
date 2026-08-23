import SlidePreview from "@/components/SlidePreview";

interface PresentationProps {
	html: string;
	onExit: () => void;
	presenterMode?: boolean;
}

export default function Presentation({
	html,
	onExit,
	presenterMode = false,
}: PresentationProps) {
	return (
		<div className="fixed inset-0 z-50 bg-white">
			<SlidePreview
				html={html}
				embedded={false}
				onExit={onExit}
				openNotesOnReady={presenterMode}
			/>
		</div>
	);
}
