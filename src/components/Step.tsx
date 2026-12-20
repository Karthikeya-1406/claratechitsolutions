/** Numbered process card (Discover / Design / Develop / Deploy, etc.). */
export function Step({
  n,
  t,
  d,
  variant = 'light',
  reveal,
  delay,
}: {
  n: string
  t: string
  d: string
  variant?: 'dark' | 'light' | 'royal'
  /** Scroll-in animation and its start in ms, inside a `useReveal` section. */
  reveal?: 'pop' | 'grow' | 'deal'
  delay?: number
}) {
  const box =
    variant === 'dark' ? 'dk' : variant === 'royal' ? 'grad-royal shadow-[0_14px_34px_rgba(47,107,255,.35)]' : 'wc'
  const num = variant === 'dark' ? 'text-brand-4' : variant === 'royal' ? 'text-[#DCE7FF]' : 'text-brand'
  const body = variant === 'dark' ? 'text-dim' : variant === 'royal' ? 'text-ice' : 'text-muted'
  return (
    <div data-reveal={reveal} data-delay={delay} className={`rounded-3xl p-7 ${box}`}>
      <div className={`ant text-[64px] leading-none ${num}`}>{n}</div>
      <div className="ant mt-3.5 text-[30px]">{t}</div>
      <p className={`mt-2 text-[15px] leading-[1.5] ${body}`}>{d}</p>
    </div>
  )
}
