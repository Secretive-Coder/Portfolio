import { CharacterRoll } from "../Common/CharacterRoll";
import { Crosshair } from "../Common/Crosshair";
import { useAmbientAudio } from "../../hooks/useAmbientAudio";

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Intro", href: "#manifesto" },
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Metrics", href: "#metrics" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { isAudioActive, toggleAudio } = useAmbientAudio();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 bg-[#050507]/80 backdrop-blur-md border-b border-neutral-800/60 transition-all duration-300">
      <Crosshair
        className="absolute bottom-[-6px] left-6 hidden md:block"
        size={10}
      />
      <Crosshair
        className="absolute bottom-[-6px] right-6 hidden md:block"
        size={10}
      />

      {/* Brand Identity */}
      <div className="flex items-center gap-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 group"
          data-cursor-text="HOME"
        >
          <div className="w-7 h-7 rounded-lg border border-neutral-700 bg-neutral-900 flex items-center justify-center group-hover:border-indigo-500 transition-colors">
            <span className="w-2 h-2 rounded-sm bg-gradient-to-tr from-indigo-500 to-purple-400 group-hover:scale-125 transition-transform" />
          </div>
          <span className="font-display font-bold text-sm tracking-wider uppercase text-neutral-100 group-hover:text-white">
            PORTFOLIO
          </span>
        </a>
      </div>

      {/* Navigation Links with Character Roll Hover */}
      <nav className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-xs font-mono-tech uppercase tracking-widest text-neutral-300 hover:text-white transition-colors"
          >
            <CharacterRoll text={link.label} isUppercase />
          </a>
        ))}
      </nav>

      {/* Interactive Sound Indicator & Clean Borderless Social Links */}
      <div className="flex items-center gap-5">
        {/* Audio Visualizer Toggle */}
        <button
          type="button"
          onClick={toggleAudio}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 text-xs font-mono-tech text-neutral-400 hover:text-neutral-200 transition-all"
          title="Toggle Ambient Audio Experience"
          data-cursor-text="AUDIO"
        >
          <span className="flex items-end gap-[2px] h-3">
            <span
              className={`w-[2px] bg-indigo-400 transition-all ${
                isAudioActive ? "h-3 animate-pulse" : "h-1"
              }`}
            />
            <span
              className={`w-[2px] bg-purple-400 transition-all ${
                isAudioActive ? "h-2 animate-bounce" : "h-2"
              }`}
            />
            <span
              className={`w-[2px] bg-pink-400 transition-all ${
                isAudioActive ? "h-3.5 animate-pulse" : "h-1"
              }`}
            />
          </span>
          <span className="text-[10px] tracking-wider uppercase">
            {isAudioActive ? "SOUND ON" : "SOUND"}
          </span>
        </button>

        {/* Clean Borderless Monochrome Social Icons */}
        <div className="flex items-center gap-4 pl-1">
          {/* GitHub */}
          <a
            href="https://github.com/your_username_here"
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
            href="https://linkedin.com/in/your_profile_here"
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

          {/* WhatsApp */}
          <a
            href="https://wa.me/your_number_here"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-300 hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
            data-cursor-text="WHATSAPP"
            aria-label="WhatsApp"
          >
            <svg
              className="w-5 h-5 fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/your_username_here"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-300 hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
            data-cursor-text="INSTAGRAM"
            aria-label="Instagram"
          >
            <svg
              className="w-5 h-5 fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
