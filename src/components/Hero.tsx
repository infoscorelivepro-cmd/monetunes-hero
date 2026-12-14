import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { Loader2, Search } from 'lucide-react'
import { RoyaltyNetwork } from './RoyaltyNetwork'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const societies = [
  'ACDAM', 'ACUM', 'AGADU', 'AKM', 'APRA AMCOS', 'BMI', 'BUMA/STEMRA', 'GEMA', 'JASRAC',
  'KODA', 'PRS', 'SACEM', 'SGAE', 'SIAE', 'SOCAN', 'SUISA', 'STIM', 'TEOSTO', 'ZAiKS',
]

export function Hero() {
  const reduce = useReducedMotion()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'idle' | 'scanning'>('idle')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setStatus('scanning')
    // Demo only: the real site would call the royalty estimate API here.
    window.setTimeout(() => setStatus('idle'), 2400)
  }

  return (
    <section className="relative overflow-hidden">
      {/* subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-14 sm:px-8 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-24">
        <motion.div variants={container} initial={reduce ? false : 'hidden'} animate="show">
          <motion.h1
            variants={item}
            className="text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] text-neutral-50 sm:text-6xl lg:text-[72px]"
          >
            Find royalties
            <br />
            you’re <span className="text-brand">owed</span>.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-[30rem] text-base leading-relaxed text-neutral-300 sm:text-lg">
            Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
            ownership.
          </motion.p>

          <motion.form variants={item} onSubmit={onSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-2.5">
            <label className="relative flex-1">
              <span className="sr-only">Artist name or Spotify link</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Artist name or Spotify link"
                className="h-12 w-full rounded border border-white/10 bg-white/[0.04] pr-4 pl-10 text-[15px] text-white placeholder:text-neutral-500 transition-colors outline-none focus:border-brand/60 focus:bg-white/[0.06]"
              />
            </label>
            <motion.button
              type="submit"
              whileHover={reduce ? undefined : { y: -1 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="flex h-12 items-center justify-center gap-2 rounded bg-brand px-6 text-[15px] font-semibold text-white shadow-[0_8px_30px_-8px_rgba(213,26,54,0.6)] transition-colors hover:bg-brand-dark"
            >
              {status === 'scanning' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Scanning…
                </>
              ) : (
                'Find my royalties'
              )}
            </motion.button>
          </motion.form>

          <div className="h-6">
            <AnimatePresence>
              {status === 'scanning' && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 text-sm text-neutral-400"
                  role="status"
                >
                  Checking 200+ societies for “{query}”…
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.div variants={item} className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-400">
            Label, publisher or manager?
            <a
              href="#"
              className="rounded border border-white/15 px-3 py-1.5 font-semibold text-white transition-colors hover:border-white/40"
            >
              Book a demo
            </a>
          </motion.div>
        </motion.div>

        <div className="mx-auto w-full max-w-[520px] lg:max-w-none">
          <RoyaltyNetwork />
        </div>
      </div>

      {/* societies strip */}
      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="border-t border-white/10 pt-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            We reconcile across 200+ societies
          </p>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div
              className="flex w-max gap-12"
              animate={reduce ? undefined : { x: ['0%', '-50%'] }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            >
              {[...societies, ...societies].map((s, i) => (
                <span
                  key={i}
                  className="text-lg font-bold tracking-wide whitespace-nowrap text-neutral-500 transition-colors hover:text-neutral-200"
                  aria-hidden={i >= societies.length}
                >
                  {s}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
