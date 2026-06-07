import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

const makeRepo = (id: number) => ({
  id,
  name: `repo-${id}`,
  description: `Description ${id}`,
  html_url: `https://github.com/github/repo-${id}`,
  language: "TypeScript",
  stargazers_count: id * 10,
  forks_count: id,
  updated_at: "2026-01-01T00:00:00Z",
  visibility: "public",
  archived: false,
});

describe("App", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("loads repositories from the GitHub API", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => Array.from({ length: 10 }, (_, index) => makeRepo(index + 1)),
    } as Response);

    render(<App />);

    expect(await screen.findByRole("link", { name: "repo-1" })).toBeInTheDocument();
    expect(screen.getByText("Showing 1-10")).toBeInTheDocument();
  });

  it("requests the next page when the next button is used", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => Array.from({ length: 10 }, (_, index) => makeRepo(index + 1)),
    } as Response);

    render(<App />);
    await screen.findByRole("link", { name: "repo-1" });

    await userEvent.click(screen.getByRole("button", { name: "Next" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(String(fetchMock.mock.calls[1][0])).toContain("page=2");
  });

  it("shows an accessible error when GitHub returns an error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({}),
    } as Response);

    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent("GitHub returned 403");
  });
});
