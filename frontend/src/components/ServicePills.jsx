import { LAYANAN } from '../data/simulasi'

export default function ServicePills({ active, onChange }) {
  return (
    <div className="bg-white border-b border-abu-mid py-3 overflow-x-auto scrollbar-none">
      <div className="flex gap-2 justify-center px-5 min-w-max mx-auto">
        {LAYANAN.map((l) => (
          <button
            key={l.id}
            onClick={() => onChange(l.id)}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border-[1.5px] transition-all flex-shrink-0
              ${active === l.id
                ? 'bg-merah text-white border-merah'
                : 'bg-abu-lt text-abu-dk border-transparent hover:border-merah hover:text-merah hover:bg-white'
              }`}
          >
            <span className="text-sm">{l.icon}</span>
            {l.label}
          </button>
        ))}
      </div>
    </div>
  )
}
