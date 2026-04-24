const BADGES = ['e-KTP', 'BPJS Kesehatan', 'Izin Usaha', 'SIM', 'NPWP']

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-merah-dk via-merah to-[#C0392B] relative overflow-hidden">

      {/* Dekorasi background */}
      <div className="absolute rounded-full pointer-events-none -right-20 -top-20 w-96 h-96 bg-white/5" />
      <div className="absolute bottom-0 w-64 h-64 rounded-full pointer-events-none -left-10 bg-black/10" />

      {/* Konten */}
      <div className="relative z-10 flex flex-col items-center max-w-3xl py-8 mx-auto text-center px-7">

        {/* Judul utama */}
        <h1 className="font-sans text-[36px] font-bold text-white uppercase leading-[1.2] mb-3">
          Asisten Layanan Publik Indonesia<br />
        </h1>

        {/* Subjudul */}
        <p className="text-white/65 text-[14px] font-normal leading-relaxed max-w-md mb-5">
          Tidak perlu antre, tidak perlu bingung. Cukup ketik atau bicara dalam bahasa Indonesia sehari-hari.
        </p>

        {/* Badge layanan */}

      </div>
    </div>
  )
}
