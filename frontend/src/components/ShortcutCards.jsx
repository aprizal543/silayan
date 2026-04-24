import { SHORTCUTS } from '../data/simulasi'

export default function ShortcutCards({ onAsk, onScan }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {SHORTCUTS.map((sc) => (
        <button
          key={sc.title}
          onClick={() => sc.q === '__scan__' ? onScan() : onAsk(sc.q)}
          className="bg-white border-[1.5px] border-abu-mid rounded-2xl p-3.5 flex items-start gap-2.5 text-left hover:border-merah hover:shadow-md hover:shadow-merah/10 hover:-translate-y-0.5 transition-all"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${sc.bg}`}>
            {sc.icon}
          </div>
          <div>
            <p className="text-xs font-semibold text-hitam mb-0.5 leading-snug">{sc.title}</p>
            <p className="text-[11px] text-abu font-light leading-snug">{sc.sub}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
