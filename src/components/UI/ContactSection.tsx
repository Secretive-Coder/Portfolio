import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CharacterRoll } from "../Common/CharacterRoll";
import { Crosshair } from "../Common/Crosshair";
import { Magnetic } from "../Common/Magnetic";
import { SplitTextReveal } from "../Common/SplitTextReveal";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { submitInquiry } from "../../services/contactService";
import type {
  BudgetRange,
  InquiryFormData,
  ServiceType,
} from "../../types/inquiry";

gsap.registerPlugin(ScrollTrigger);

const SERVICES_OPTIONS: readonly ServiceType[] = [
  "Creative Web & 3D",
  "Full-Stack Web App",
  "Architecture & Strategy",
  "Performance & Motion",
];

const BUDGET_OPTIONS: readonly BudgetRange[] = [
  "$5k - $10k",
  "$10k - $25k",
  "$25k - $50k",
  "$50k+",
];

const SOCIAL_CHANNELS = [
  { label: "GitHub", href: "https://github.com/Secretive-Coder" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/progyan-pratim-handique-ab667933b",
  },
  { label: "Email", href: "mailto:handiqueprogyan2001@gmail.com" },
] as const;

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<InquiryFormData>({
    name: "",
    email: "",
    service: "Creative Web & 3D",
    budget: "$10k - $25k",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: content,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitInquiry(formData);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        service: "Creative Web & 3D",
        budget: "$10k - $25k",
        message: "",
      });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4500);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to send inquiry right now.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 pt-32 pb-12 bg-[#050507]/95 flex flex-col justify-between"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair
        className="absolute top-12 right-6 hidden md:block"
        size={14}
      />

      <div
        ref={contentRef}
        className="max-w-5xl mx-auto w-full space-y-16 my-auto"
      >
        {/* Section Headline */}
        <div className="space-y-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span>05 / Initiation &amp; Inquiries</span>
          </div>

          <SplitTextReveal
            as="h2"
            className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-neutral-100 uppercase tracking-tight leading-[1.02]"
            segments={[
              { text: "Let's build something", lineBreakAfter: true },
              {
                text: "remarkable together.",
                className:
                  "text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300",
              },
            ]}
          />

          <p className="text-sm sm:text-base font-sans font-normal text-neutral-400 max-w-xl">
            Have a project in mind or seeking technical leadership? Send a brief
            inquiry below. We typically respond within 24 hours.
          </p>
        </div>

        {/* Interactive Inquiry Terminal Form */}
        <form
          onSubmit={handleSubmit}
          className="p-8 sm:p-12 rounded-3xl border border-neutral-800/80 bg-neutral-950/90 space-y-8 relative"
        >
          <Crosshair className="absolute top-4 left-4" size={12} />
          <Crosshair className="absolute top-4 right-4" size={12} />
          <Crosshair className="absolute bottom-4 left-4" size={12} />
          <Crosshair className="absolute bottom-4 right-4" size={12} />

          {/* Service Picker */}
          <div className="space-y-3">
            <label className="text-xs font-mono-tech text-neutral-400 uppercase tracking-wider block">
              1. Select a Capability:
            </label>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES_OPTIONS.map((service) => {
                const isSelected = formData.service === service;
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setFormData({ ...formData, service })}
                    className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all duration-200 border ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-950"
                        : "bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-neutral-200"
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Range Picker */}
          <div className="space-y-3">
            <label className="text-xs font-mono-tech text-neutral-400 uppercase tracking-wider block">
              2. Estimated Scope / Budget:
            </label>
            <div className="flex flex-wrap gap-2.5">
              {BUDGET_OPTIONS.map((budget) => {
                const isSelected = formData.budget === budget;
                return (
                  <button
                    key={budget}
                    type="button"
                    onClick={() => setFormData({ ...formData, budget })}
                    className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all duration-200 border ${
                      isSelected
                        ? "bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-950"
                        : "bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-neutral-200"
                    }`}
                  >
                    {budget}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <label
                htmlFor="inquiry-name"
                className="text-xs font-mono-tech text-neutral-400 uppercase"
              >
                Your Name:
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                placeholder="e.g. Alex Morgan"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/80 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-sm text-neutral-100 placeholder-neutral-600 font-sans font-normal transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="inquiry-email"
                className="text-xs font-mono-tech text-neutral-400 uppercase"
              >
                Email Address:
              </label>
              <input
                id="inquiry-email"
                type="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/80 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-sm text-neutral-100 placeholder-neutral-600 font-sans font-normal transition-colors"
              />
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-2">
            <label
              htmlFor="inquiry-message"
              className="text-xs font-mono-tech text-neutral-400 uppercase"
            >
              Project Description / Goals:
            </label>
            <textarea
              id="inquiry-message"
              rows={3}
              required
              placeholder="Tell us about your project vision, timeline, and goals..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl bg-neutral-900/80 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-sm text-neutral-100 placeholder-neutral-600 font-sans font-normal transition-colors resize-none"
            />
          </div>

          {/* Status Feedback */}
          {submitError && (
            <p
              role="alert"
              className="text-xs font-mono-tech text-rose-400 bg-rose-950/30 border border-rose-500/30 rounded-xl px-4 py-3"
            >
              {submitError}
            </p>
          )}

          {/* Submit Button & Direct Contacts */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-900">
            <Magnetic strength={0.25}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 rounded-full bg-neutral-100 text-neutral-950 font-sans font-normal text-sm uppercase tracking-wider hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.35)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                data-cursor-text="SEND"
              >
                {isSubmitting ? (
                  "Dispatching..."
                ) : isSubmitted ? (
                  "Inquiry Dispatched ✓"
                ) : (
                  <CharacterRoll text="Dispatch Inquiry ↗" isUppercase />
                )}
              </button>
            </Magnetic>

            <div className="text-xs font-mono-tech text-neutral-400 flex items-center gap-4">
              <span>Or direct email:</span>
              <a
                href="mailto:handiqueprogyan2001@gmail.com"
                className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
              >
                handiqueprogyan2001@gmail.com
              </a>
            </div>
          </div>
        </form>
      </div>

      {/* Expansive Architectural Footer */}
      <footer className="max-w-6xl mx-auto w-full pt-20 mt-16 border-t border-neutral-900 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono-tech text-neutral-500">
          <div>
            <span>
              &copy; {new Date().getFullYear()} Creative Studio. All Rights
              Reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            {SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-200 transition-colors"
              >
                <CharacterRoll text={channel.label} isUppercase />
              </a>
            ))}
          </div>

          <Magnetic strength={0.25}>
            <a
              href="#hero"
              className="px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/60 hover:border-neutral-600 text-neutral-300 hover:text-white uppercase tracking-widest transition-colors"
              data-cursor-text="TOP"
            >
              Back to Top ↑
            </a>
          </Magnetic>
        </div>
      </footer>
    </section>
  );
}
