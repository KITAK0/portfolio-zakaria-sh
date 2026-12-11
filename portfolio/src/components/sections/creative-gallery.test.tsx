import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CreativeGallery } from "./creative-gallery";

describe("CreativeGallery", () => {
  it("renders the first page of creatives and opens the lightbox", async () => {
    render(<CreativeGallery locale="en" />);

    const thumbnails = screen.getAllByTestId("creative-thumbnail");
    expect(thumbnails).toHaveLength(9);
    expect(screen.getAllByRole("img")).toHaveLength(9);
    expect(
      screen.getAllByRole("img").every((image) => (image as HTMLImageElement).alt.length > 20),
    ).toBe(true);

    fireEvent.click(thumbnails[0]!);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("01 / 13")).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(screen.getByText("02 / 13")).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(screen.getByText("01 / 13")).toBeInTheDocument();
  });

  it("closes with Escape and filters by client", async () => {
    render(<CreativeGallery locale="en" />);

    fireEvent.click(screen.getAllByTestId("creative-thumbnail")[0]!);
    const dialog = await screen.findByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    const filters = screen.getByRole("group", { name: /filter by client/i });
    fireEvent.click(within(filters).getByRole("button", { name: /^SANLAM/ }));

    await waitFor(() => {
      expect(screen.getAllByTestId("creative-thumbnail")).toHaveLength(3);
    });
  });
});
