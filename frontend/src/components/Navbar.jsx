import { useState } from 'react'
import { RiGovernmentLine } from 'react-icons/ri'
import LoginModal from './LoginModal'

export default function Navbar({ loggedIn, onLogin }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <nav className="bg-merah h-[60px] flex items-center justify-between px-6 sticky top-0 z-50 shadow-lg shadow-merah/20">
        {/* Kiri */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center border border-white/20">
            <RiGovernmentLine className="text-white text-lg" />
          </div>
          <div>
            <span className="font-serif text-white text-xl tracking-tight leading-none block">SiLayan</span>
            <span className="text-white/60 text-[11px] font-light block mt-0.5">Asisten Layanan Publik Indonesia</span>
          </div>
        </div>

        {/* Kanan */}
        <div className="flex items-center gap-2">
          {loggedIn ? (
            <div className="flex items-center gap-2 bg-white/15 border border-white/20 px-3 py-1.5 rounded-full">
              <span className="text-sm">👤</span>
              <span className="text-white text-xs font-medium">Akun Saya</span>
            </div>
          ) : (
            <button
              onClick={() => setShowModal(true)}
              className="bg-white/15 border border-white/25 text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-white/25 transition-all"
            >
              Masuk
            </button>
          )}
        </div>
      </nav>

      {showModal && (
        <LoginModal
          onLogin={(provider) => { onLogin(provider); setShowModal(false) }}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
