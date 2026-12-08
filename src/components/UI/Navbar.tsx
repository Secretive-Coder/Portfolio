import { useEffect, useRef, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { CharacterRoll } from "../Common/CharacterRoll";
import { Crosshair } from "../Common/Crosshair";
import { Magnetic } from "../Common/Magnetic";
import { useAmbientAudio } from "../../hooks/useAmbientAudio";
import { audioEngine } from "../../services/audioEngine";

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly index: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { index: "01", label: "Intro", href: "#manifesto" },
  { index: "02", label: "Work", href: "#projects" },
  { index: "03", label: "Services", href: "#services" },
  { index: "04", label: "Metrics", href: "#metrics" },
  { index: "05", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { isAudioActive, toggleAudio } = useAmbientAudio();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const eqBarRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    if (!isAudioActive) {
      eqBarRefs.current.forEach((bar, idx) => {
        if (!bar) return;
        bar.style.height = idx === 1 ? "8px" : "4px";
      });
      return;
    }

    let rafId = 0;
    const animateEq = (): void => {
      const { bass, mid, treble } = audioEngine.getFrequencyBands();
      const levels = [bass, mid, treble];
      eqBarRefs.current.forEach((bar, idx) => {
        if (!bar) return;
        const energy = levels[idx] ?? 0;
        const heightPx = 4 + Math.min(1, energy * 2.2) * 11;
        bar.style.height = `${heightPx.toFixed(1)}px`;
      });
      rafId = requestAnimationFrame(animateEq);
    };

    rafId = requestAnimationFrame(animateEq);
    return () => cancelAnimationFrame(rafId);
  }, [isAudioActive]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleSectionNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ): void => {
    setIsMobileMenuOpen(false);
    if (pathname === "/") return;

    event.preventDefault();
    void navigate({ to: "/" }).then(() => {
      setTimeout(() => {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 bg-[#050507]/75 backdrop-blur-xl border-b border-neutral-800/50 transition-all duration-300">
        <Crosshair
          className="absolute -bottom-1.5 left-6 hidden md:block"
          size={10}
        />
        <Crosshair
          className="absolute -bottom-1.5 right-6 hidden md:block"
          size={10}
        />

        {/* Brand Identity */}
        <div className="flex items-center gap-6">
          <Magnetic strength={0.25}>
            <a
              href="#hero"
              onClick={(e) => handleSectionNavigation(e, "#hero")}
              className="flex items-center gap-2.5 group"
              data-cursor-text="HOME"
            >
              <div className="w-7 h-7 rounded-lg border border-neutral-700 bg-neutral-900 flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                <span className="w-2 h-2 rounded-sm bg-linear-to-tr from-indigo-500 to-purple-400 group-hover:scale-125 transition-transform" />
              </div>
              <span className="font-display font-bold text-sm tracking-wider uppercase text-neutral-100 group-hover:text-white">
                PORTFOLIO
              </span>
            </a>
          </Magnetic>
        </div>

        {/* Navigation Links with Character Roll Hover */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <Magnetic key={link.href} strength={0.22}>
              <a
                href={link.href}
                onClick={(e) => handleSectionNavigation(e, link.href)}
                className="text-xs font-mono-tech uppercase tracking-widest text-neutral-300 hover:text-white transition-colors py-1"
              >
                <CharacterRoll text={link.label} isUppercase />
              </a>
            </Magnetic>
          ))}
        </nav>

        {/* Interactive Sound Indicator, Social Links & Mobile Trigger */}
        <div className="flex items-center gap-4 md:gap-5">
          {/* Audio Visualizer Toggle */}
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={toggleAudio}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 text-xs font-mono-tech text-neutral-400 hover:text-neutral-200 transition-all"
              title="Toggle Ambient Audio Experience"
              aria-pressed={isAudioActive}
              data-cursor-text="AUDIO"
            >
              <span className="flex items-end gap-0.5 h-3.5">
                <span
                  ref={(el) => {
                    eqBarRefs.current[0] = el;
                  }}
                  className="w-0.5 h-1 bg-indigo-400 transition-[height] duration-75"
                />
                <span
                  ref={(el) => {
                    eqBarRefs.current[1] = el;
                  }}
                  className="w-0.5 h-2 bg-purple-400 transition-[height] duration-75"
                />
                <span
                  ref={(el) => {
                    eqBarRefs.current[2] = el;
                  }}
                  className="w-0.5 h-1 bg-pink-400 transition-[height] duration-75"
                />
              </span>
              <span className="text-[10px] tracking-wider uppercase">
                {isAudioActive ? "SOUND ON" : "SOUND"}
              </span>
            </button>
          </Magnetic>

          {/* Clean Borderless Monochrome Social Icons */}
          <div className="hidden sm:flex items-center gap-4 pl-1">
            {/* GitHub */}
            <a
              href="https://github.com/Secretive-Coder"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
              data-cursor-text="GITHUB"
              aria-label="GitHub"
            >
              <svg
                className="w-5 h-5 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/progyan-pratim-handique-ab667933b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
              data-cursor-text="LINKEDIN"
              aria-label="LinkedIn"
            >
              <svg
                className="w-5 h-5 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.7a1.6 1.6 0 110-3.2 1.6 1.6 0 010 3.2zM19 19h-3v-5.5c0-1.3-.5-2.2-1.6-2.2-1 0-1.5.7-1.7 1.4-.1.3-.1.6-.1.9V19H9.6s.1-10 0-11h3v1.6c.4-.6 1.2-1.6 2.8-1.6 2.1 0 3.6 1.4 3.6 4.3V19z"
                />
              </svg>
            </a>

            {/* Mail */}
            <a
              href="mailto:handiqueprogyan2001@gmail.com"
              className="text-neutral-300 hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
              data-cursor-text="MAIL"
              aria-label="Email"
            >
              <svg
                className="w-5 h-5 fill-none stroke-current"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/80 text-[11px] font-mono-tech uppercase tracking-widest text-neutral-200"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileMenuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-[#050507]/95 backdrop-blur-2xl flex flex-col justify-between px-6 pt-28 pb-10 md:hidden animate-fadeIn"
        >
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={`mobile-${link.href}`}
                href={link.href}
                onClick={(e) => handleSectionNavigation(e, link.href)}
                className="flex items-baseline justify-between py-3 border-b border-neutral-900 text-3xl font-display font-bold uppercase tracking-tight text-neutral-100 hover:text-indigo-300 transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono-tech text-indigo-400">
                  {link.index}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between pt-6 border-t border-neutral-900">
            <button
              type="button"
              onClick={toggleAudio}
              className="px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900 text-xs font-mono-tech text-neutral-300 uppercase tracking-widest"
            >
              {isAudioActive ? "SOUND ON" : "SOUND OFF"}
            </button>
            <span className="text-xs font-mono-tech text-neutral-500">
              EST. 2024
            </span>
          </div>
        </div>
      )}
    </>
  );
}
