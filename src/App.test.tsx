import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders app with editor", () => {
	render(<App />);
	expect(screen.getByTestId("html-editor")).toBeInTheDocument();
	expect(screen.getByTestId("preview-panel")).toBeInTheDocument();
});
