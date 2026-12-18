/** Numbered process card (Discover / Design / Develop / Deploy, etc.). */
export function Step({
  n,
  t,
  d,
  variant = 'light',
}: {
  n: string
  t: string
  d: string
  variant?: 'dark' | 'light' | 'royal'
}) {
  const box =
    variant === 'dark' ? 'dk' : variant === 'royal' ? 'grad-royal shadow-[0_14px_34px_rgba(47,107,255,.35)]' : 'wc'
  const num = variant === 'dark' ? 'text-brand-4' : variant === 'royal' ? 'text-[#DCE7FF]' : 'text-brand'
  const body = variant === 'dark' ? 'text-dim' : variant === 'royal' ? 'text-ice' : 'text-muted'
  return (
    <div className={`rounded-3xl p-7 ${box}`}>
      <div className={`ant text-[64px] leading-none ${num}`}>{n}</div>
      <div className="ant mt-3.5 text-[30px]">{t}</div>
      <p className={`mt-2 text-[15px] leading-[1.5] ${body}`}>{d}</p>
    </div>
  )
}
