import { useEffect } from 'react'
import { RiCloseLine } from 'react-icons/ri'

const OPSI = [
  { provider: 'google',    icon: '🌐', label: 'Lanjutkan dengan Google' },
  { provider: 'microsoft', icon: '🪟', label: 'Lanjutkan dengan Microsoft' },
]

export default function LoginModal({ onLogin, onClose }) {
  // Tutup dengan ESC
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-[20px] p-7 max-w-[340px] w-full shadow-2xl animate-fade-up">
        {/* Tutup */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 w-8 h-8 rounded-lg bg-abu-lt flex items-center justify-center text-abu hover:bg-abu-mid transition-all"
        >
          <RiCloseLine className="text-lg" />
        </button>

        <div className="text-4xl text-center mb-3">🔐</div>
        <h3 className="font-serif text-[22px] text-center text-hitam mb-2">Masuk ke SiLayan</h3>
        <p className="text-[12px] text-abu text-center leading-relaxed mb-6 font-light">
          Untuk menggunakan fitur unggah dan periksa dokumen, kamu perlu masuk terlebih dahulu menggunakan akun yang sudah ada.
        </p>

        {OPSI.map(({ provider, icon, label }) => (
          <button
            key={provider}
            onClick={() => onLogin(provider)}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border-[1.5px] border-abu-mid rounded-xl mb-2 text-[13px] font-medium text-hitam hover:border-merah hover:bg-merah-lt hover:text-merah transition-all"
          >
            <span className="text-lg">{icon}</span>
            {label}
          </button>
        ))}

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-abu-lt text-abu text-[12px] hover:bg-abu-mid transition-all mt-1"
        >
          Batal, kembali ke halaman utama
        </button>
      </div>
    </div>
  )
}
