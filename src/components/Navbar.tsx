import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from './Logo'

const links = ['Pricing', 'Partners', 'How it works', 'Use Cases', 'Blog']

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-30">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Logo />
          <ul className="hidden items-center gap-6 text-sm text-neutral-300 lg:flex">
            {links.map((l) => (
              <li key={l}>
                <a href="#" className="flex items-center gap-1 transition-colors hover:text-white">
                  {l}
                  {l === 'Use Cases' && <ChevronDown className="h-3.5 w-3.5" />}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#"
                className="rounded border border-brand/30 bg-brand/10 px-2.5 py-1.5 font-medium text-brand transition-colors hover:bg-brand/20"
              >
                Free Royalty Calculator
              </a>
            </li>
          </ul>
        </div>

        <div className="hidden items-center gap-5 text-sm lg:flex">
          <a href="#" className="rounded bg-brand px-3.5 py-2 font-semibold text-white transition-colors hover:bg-brand-dark">
            Book a demo
          </a>
          <span className="h-6 w-px bg-white/10" />
          <a href="#" className="text-neutral-400 transition-colors hover:text-white">Sign in</a>
          <a href="#" className="text-neutral-400 transition-colors hover:text-white">Sign up</a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded p-2 text-neutral-200 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-16 border-y border-white/10 bg-ink/95 px-5 py-4 backdrop-blur lg:hidden"
          >
            <ul className="flex flex-col gap-1 text-neutral-200">
              {links.map((l) => (
                <li key={l}>
                  <a href="#" className="block rounded px-2 py-2.5 hover:bg-white/5">{l}</a>
                </li>
              ))}
              <li>
                <a href="#" className="block rounded px-2 py-2.5 font-medium text-brand hover:bg-white/5">
                  Free Royalty Calculator
                </a>
              </li>
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <a href="#" className="rounded border border-white/15 py-2.5 text-center text-neutral-200">Sign in</a>
              <a href="#" className="rounded bg-brand py-2.5 text-center font-semibold text-white">Book a demo</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
