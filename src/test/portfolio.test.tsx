import { existsSync } from "node:fs";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Index from "@/pages/Index";
import Contact from "@/components/sections/Contact";
import Skills from "@/components/sections/Skills";
import { portfolioData } from "@/data/portfolio";

beforeEach(() => {
  // jsdom has no canvas; the cloth pattern is decorative.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("page", () => {
  it("points every in-page link at an element that exists", () => {
    const { container } = render(<Index />);
    const links = [...container.querySelectorAll('a[href^="#"]')];
    expect(links.length).toBeGreaterThan(5);
    for (const link of links) {
      const id = link.getAttribute("href")!.slice(1);
      expect(container.querySelector(`[id="${id}"]`), `#${id}`).not.toBeNull();
    }
  });

  it("references files that exist in public", () => {
    const files = [portfolioData.personalInfo.resumeUrl, ...portfolioData.projects.map((p) => p.image.src)];
    for (const file of files) expect(existsSync(`public${file}`), file).toBe(true);
  });

  it("marks a tool only on the projects that used it", () => {
    render(<Skills />);
    const row = screen.getByRole("rowheader", { name: "MySQL" }).closest("tr")!;
    const expected = [portfolioData.suite, ...portfolioData.projects].map((p) =>
      p.technologies.includes("MySQL") ? "Used" : "",
    );
    expect(within(row).getAllByRole("cell").map((cell) => cell.textContent)).toEqual(expected);
  });

  it("opens the mobile menu and closes it with Escape", () => {
    render(<Index />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  });
});

describe("contact form", () => {
  const fillAndSend = () => {
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Asha" } });
    fireEvent.change(screen.getByLabelText("Your email"), { target: { value: "asha@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  };

  it("confirms and clears the form once sent", async () => {
    const send = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", send);
    render(<Contact />);
    fillAndSend();
    expect(await screen.findByText(/Message sent/)).toBeInTheDocument();
    expect(JSON.parse(send.mock.calls[0][1].body)).toMatchObject({ name: "Asha", message: "Hello" });
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("keeps the message and offers email when sending fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    render(<Contact />);
    fillAndSend();
    expect(await screen.findByText(/wasn't sent/)).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });
});
