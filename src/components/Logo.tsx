type Props = { className?: string }

/** Simple vector mark inspired by the Monetunes logo (a play/record shape around a note). */
export function LogoMark({ className = 'h-6 w-6' }: Props) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 22V12a8 8 0 1 1 8 8h-3"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="10.5" cy="23" r="4" stroke="currentColor" strokeWidth="3.2" />
    </svg>
  )
}

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-1.5 text-white" aria-label="Monetunes home">
      <LogoMark className="h-7 w-7 text-brand" />
      <span className="text-[22px] font-bold tracking-[-0.04em]">monetunes</span>
    </a>
  )
}
