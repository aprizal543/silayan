import { RiGovernmentLine, RiShieldCheckLine, RiCustomerService2Line, RiFileTextLine } from 'react-icons/ri'

const LAYANAN_LINKS = [
  'e-KTP', 'Kartu Keluarga', 'BPJS Kesehatan',
  'BPJS Ketenagakerjaan', 'NIB / Izin Usaha',
  'SIM', 'NPWP', 'Lapor Pajak', 'SKCK'
]

const KONTAK = [
  { label: 'Halo Kemendagri', val: '1500-041' },
  { label: 'BPJS Kesehatan',  val: '165' },
  { label: 'BPJS TK',         val: '175' },
  { label: 'Pajak',           val: '1500-200' },
  { label: 'Imigrasi',        val: '1500-502' },
]

const FITUR = [
  { icon: <RiCustomerService2Line />, label: 'Asisten Percakapan AI' },
  { icon: <RiFileTextLine />,         label: 'Pencarian Regulasi Resmi' },
  { icon: <RiShieldCheckLine />,      label: 'Pemeriksaan Dokumen' },
]

export default function Footer() {
  return (
    <footer className="text-white bg-hitam">

      {/* Main footer */}
      <div className="grid max-w-5xl grid-cols-1 gap-10 px-6 py-10 mx-auto md:grid-cols-3">

        {/* Kolom 1 — Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center flex-shrink-0 w-9 h-9 bg-merah rounded-xl">
              <RiGovernmentLine className="text-lg text-white" />
            </div>
            <div>
              <p className="font-semibold text-[15px] leading-none">SiLayan</p>
              <p className="text-white/40 text-[11px] mt-0.5 font-light">Asisten Layanan Publik Indonesia</p>
            </div>
          </div>
          <p className="text-white/45 text-[12px] font-light leading-relaxed">
            Platform informasi layanan publik berbasis kecerdasan buatan. Setiap jawaban bersumber dari regulasi resmi pemerintah Indonesia.
          </p>
          <div className="flex flex-col gap-1.5">
            {FITUR.map((f) => (
              <div key={f.label} className="flex items-center gap-2">
                <span className="text-sm text-merah-mid">{f.icon}</span>
                <span className="text-white/50 text-[11px] font-light">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Kolom 2 — Layanan */}
        <div>
          <p className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/35 mb-4">
            Layanan Tersedia
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {LAYANAN_LINKS.map((l) => (
              <p key={l} className="text-white/55 text-[12px] font-light hover:text-white/80 transition-colors cursor-default">
                {l}
              </p>
            ))}
          </div>
        </div>

        {/* Kolom 3 — Kontak darurat */}
        <div>
          <p className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/35 mb-4">
            Kontak Layanan Resmi
          </p>
          <div className="flex flex-col gap-3">
            {KONTAK.map((k) => (
              <div key={k.label} className="flex items-center justify-between border-b border-white/8 pb-2.5">
                <span className="text-white/50 text-[12px] font-light">{k.label}</span>
                <span className="text-white/80 text-[12px] font-semibold tracking-wide">{k.val}</span>
              </div>
            ))}
          </div>
          <p className="text-white/25 text-[10px] font-light mt-3 leading-relaxed">
            Nomor di atas adalah hotline resmi pemerintah, dapat dihubungi langsung untuk pertanyaan lebih lanjut.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="flex flex-wrap items-center justify-center max-w-5xl gap-2 px-6 py-4 mx-auto">
          <p className="text-white/30 text-[11px] font-light">
            © 2026 SiLayan. Dikembangkan untuk kepentingan masyarakat Indonesia.
          </p>
        </div>
      </div>

    </footer>
  )
}
