import { Icon, type IconName } from './Icon'

/** The small white "app window" mockup used on Solutions and Portfolio cards. */
export function MiniWindow({ icon, title, compact = false }: { icon: IconName; title: string; compact?: boolean }) {
  const dot = compact ? 'size-[7px]' : 'size-2'
  const bar = compact ? 'h-2 rounded-[5px]' : 'h-2.5 rounded-md'
  return (
    <div
      className={
        compact
          ? 'h-[150px] w-[78%] rounded-t-[14px] bg-white p-3.5 shadow-[0_-10px_40px_rgba(10,20,60,.3)]'
          : 'w-[72%] rounded-[18px] bg-white p-[18px] shadow-[0_20px_50px_rgba(10,20,60,.35)]'
      }
    >
      <div className={`flex ${compact ? 'gap-[5px]' : 'mb-3.5 gap-1.5'}`}>
        <span className={`${dot} rounded-full bg-line-2`} />
        <span className={`${dot} rounded-full bg-line-2`} />
        <span className={`${dot} rounded-full bg-line-2`} />
      </div>
      <div className={`flex items-center ${compact ? 'mt-3.5 gap-2.5' : 'gap-3'}`}>
        <Icon name={icon} size={compact ? 22 : 26} color="#2F6BFF" className="shrink-0" />
        <span className={`ant text-ink ${compact ? 'text-[17px]' : 'text-xl'}`}>{title}</span>
      </div>
      <div className={`flex flex-col ${compact ? 'mt-3 gap-[7px]' : 'mt-3.5 gap-2'}`}>
        <span className={`${bar} w-[90%] bg-ice`} />
        <span className={`${bar} ${compact ? 'w-[65%]' : 'w-[70%]'} bg-ice`} />
        <span className={`${bar} ${compact ? 'w-[45%]' : 'w-[55%]'} bg-[linear-gradient(90deg,#2F6BFF,#9CC2FF)]`} />
      </div>
    </div>
  )
}
