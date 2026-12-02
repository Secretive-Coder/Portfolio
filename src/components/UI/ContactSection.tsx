import React, { useState } from 'react'
import { CharacterRoll } from '../Common/CharacterRoll'
import { Crosshair } from '../Common/Crosshair'
import type { BudgetRange, InquiryFormData, ServiceType } from '../../types/inquiry'

const SERVICES_OPTIONS: readonly ServiceType[] = [
  'Creative Web & 3D',
  'Full-Stack Web App',
  'Architecture & Strategy',
  'Performance & Motion',
]

const BUDGET_OPTIONS: readonly BudgetRange[] = [
  '$5k - $10k',
  '$10k - $25k',
  '$25k - $50k',
  '$50k+',
]

const SOCIAL_CHANNELS = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Twitter / X', href: 'https://x.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
]

export function ContactSection() {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    service: 'Creative Web & 3D',
    budget: '$10k - $25k',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        service: 'Creative Web & 3D',
        budget: '$10k - $25k',
        message: '',
      })
    }, 4000)
  }

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 pt-32 pb-12 bg-[#050507] flex flex-col justify-between"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />

      <div className="max-w-5xl mx-auto w-full space-y-16 my-auto">
        {/* Section Headline */}
        <div className="space-y-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span>05 / Initiation & Inquiries</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-neutral-100 uppercase tracking-tight leading-tight">
            Let's build something <br />
            <span className="font-editorial lowercase font-normal text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
              remarkable together.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 font-light max-w-xl">
            Have a project in mind or seeking technical leadership? Send a brief inquiry below.
            We typically respond within 24 hours.
          </p>
        </div>

        {/* Interactive Inquiry Terminal Form */}
        <form
          onSubmit={handleSubmit}
          className="p-8 sm:p-12 rounded-3xl border border-neutral-800/80 bg-neutral-950/70 backdrop-blur-xl space-y-8 relative"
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
                const isSelected = formData.service === service
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setFormData({ ...formData, service })}
                    className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all duration-200 border ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-950'
                        : 'bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-neutral-200'
                    }`}
                  >
                    {service}
                  </button>
                )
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
                const isSelected = formData.budget === budget
                return (
                  <button
                    key={budget}
                    type="button"
                    onClick={() => setFormData({ ...formData, budget })}
                    className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all duration-200 border ${
                      isSelected
                        ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-950'
                        : 'bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-neutral-200'
                    }`}
                  >
                    {budget}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Text Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <label htmlFor="inquiry-name" className="text-xs font-mono-tech text-neutral-400 uppercase">
                Your Name:
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                placeholder="e.g. Alex Morgan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/80 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-sm text-neutral-100 placeholder-neutral-600 font-mono-tech transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="inquiry-email" className="text-xs font-mono-tech text-neutral-400 uppercase">
                Email Address:
              </label>
              <input
                id="inquiry-email"
                type="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-neutral-900/80 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-sm text-neutral-100 placeholder-neutral-600 font-mono-tech transition-colors"
              />
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-2">
            <label htmlFor="inquiry-message" className="text-xs font-mono-tech text-neutral-400 uppercase">
              Project Description / Goals:
            </label>
            <textarea
              id="inquiry-message"
              rows={3}
              required
              placeholder="Tell us about your project vision, timeline, and goals..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-neutral-900/80 border border-neutral-800 focus:border-indigo-500 focus:outline-none text-sm text-neutral-100 placeholder-neutral-600 font-mono-tech transition-colors resize-none"
            />
          </div>

          {/* Submit Button & Direct Contacts */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-900">
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-neutral-100 text-neutral-950 font-display font-bold text-sm uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300"
              data-cursor-text="SEND"
            >
              {isSubmitted ? 'Inquiry Dispatched ✓' : <CharacterRoll text="Dispatch Inquiry ↗" isUppercase />}
            </button>

            <div className="text-xs font-mono-tech text-neutral-400 flex items-center gap-4">
              <span>Or direct email:</span>
              <a
                href="mailto:hello@trionn-portfolio.com"
                className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
              >
                hello@portfolio.io
              </a>
            </div>
          </div>
        </form>
      </div>

      {/* Expansive Architectural Footer */}
      <footer className="max-w-6xl mx-auto w-full pt-20 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono-tech text-neutral-500">
        <div>
          <span>&copy; {new Date().getFullYear()} Creative Studio. All Rights Reserved.</span>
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
      </footer>
    </section>
  )
}
