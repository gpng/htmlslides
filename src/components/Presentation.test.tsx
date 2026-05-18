import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Presentation from "./Presentation";

vi.mock("reveal.js", () => ({
	default: class MockReveal {
		initialize() {
			return Promise.resolve();
		}
		destroy() {}
		slide() {}
	},
}));

vi.mock("reveal.js/dist/reveal.css", () => ({}));

const html =
	"<style>h1 { color: red; }</style><section><h1>Slide 1</h1></section><section><h1>Slide 2</h1></section>";

describe("Presentation", () => {
	it("renders reveal container", () => {
		const { container } = render(
			<Presentation html={html} onExit={() => {}} />,
		);
		expect(container.querySelector(".reveal")).toBeInTheDocument();
	});

	it("calls onExit when Escape is pressed", () => {
		let exited = false;
		render(
			<Presentation
				html={html}
				onExit={() => {
					exited = true;
				}}
			/>,
		);
		fireEvent.keyDown(window, { key: "Escape" });
		expect(exited).toBe(true);
	});
});
