import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { name, resumeUrl } = portfolioData.personalInfo;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-xl font-bold tracking-tight">
          {name}
        </a>

        <div className="hidden items-center gap-7 text-base md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 font-medium decoration-accent decoration-2 underline-offset-8 hover:underline"
            >
              {link.name}
            </a>
          ))}
          <a href={resumeUrl} download className="text-link py-2">
            Résumé
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="-mr-3 p-3 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-y bg-background shadow-lg md:hidden"
      >
        <div className="wrap flex flex-col py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-3 text-xl font-semibold"
            >
              {link.name}
            </a>
          ))}
          <a href={resumeUrl} download className="btn btn-primary my-3">
            Download résumé
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
