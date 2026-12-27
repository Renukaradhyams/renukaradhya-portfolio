import { existsSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Index from "@/pages/Index";
import Navbar from "@/components/layout/Navbar";
import Contact from "@/components/sections/Contact";
import { portfolioData } from "@/data/portfolio";

beforeEach(() => {
  // jsdom has no IntersectionObserver, which the scroll animations need.
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("page", () => {
  it("points every in-page link at a section that exists", () => {
    const { container } = render(<Index />);
    const ids = [...container.querySelectorAll('a[href^="#"]')]
      .map((link) => link.getAttribute("href")!.slice(1))
      .filter(Boolean);
    expect(ids.length).toBeGreaterThan(5);
    for (const id of ids) expect(container.querySelector(`[id="${id}"]`), `#${id}`).not.toBeNull();
  });

  it("links to the BSC Textiles website and employee tracker", () => {
    const { container } = render(<Index />);
    expect(container.querySelector('a[href="https://bsctextiles.in/"]')).not.toBeNull();
    expect(container.querySelector('a[href="https://emptrack.bsctextiles.in/"]')).not.toBeNull();
  });

  it("closes the mobile menu after choosing Hire Me or pressing Escape", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByLabelText("Open menu"));
    fireEvent.click(screen.getAllByText("Hire Me").at(-1)!);
    expect(screen.getByLabelText("Open menu")).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(screen.getByLabelText("Open menu"));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByLabelText("Open menu")).toHaveFocus();
  });

  it("references files that exist in public", () => {
    const images = portfolioData.projects.flatMap((project) => project.image ?? []);
    expect(images.length).toBe(6);
    for (const file of [portfolioData.personalInfo.resumeUrl, ...images]) {
      expect(existsSync(`public${file}`), file).toBe(true);
    }
  });
});

describe("contact form", () => {
  const fillAndSend = () => {
    fireEvent.change(screen.getByLabelText("Your Name"), { target: { value: "Asha" } });
    fireEvent.change(screen.getByLabelText("Your Email"), { target: { value: "asha@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
    fireEvent.submit(screen.getByLabelText("Message").closest("form")!);
  };

  it("clears the form once the message is sent", async () => {
    const send = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", send);
    render(<Contact />);
    fillAndSend();
    await vi.waitFor(() => expect(screen.getByLabelText("Message")).toHaveValue(""));
    expect(JSON.parse(send.mock.calls[0][1].body)).toMatchObject({ name: "Asha", message: "Hello" });
  });

  it("keeps the message when sending fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    render(<Contact />);
    fillAndSend();
    await vi.waitFor(() => expect(log).toHaveBeenCalled());
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });
});
