import { useState, useRef } from 'react'
import { RiUploadCloud2Line } from 'react-icons/ri'

const HASIL_OCR = {
  nama:    'BUDI SANTOSO',
  nik:     '3374051205900001',
  tgl:     '12 Mei 1990',
  alamat:  'Jl. Merdeka No. 17, Semarang Tengah',
  berlaku: 'Seumur Hidup ✓',
  status:  '✅ Dokumen valid dan terbaca dengan jelas',
}

export default function ScanBox({ onUpload }) {
  const [hasil, setHasil]       = useState(null)
  const [loading, setLoading]   = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef(null)

  function prosesFile(file) {
    if (!file) return
    setLoading(true)
    setHasil(null)
    onUpload(file)
    setTimeout(() => { setLoading(false); setHasil(HASIL_OCR) }, 2200)
  }

  function handleChange(e) { prosesFile(e.target.files[0]) }

  function handleDrop(e) {
    e.preventDefault(); setDragOver(false)
    prosesFile(e.dataTransfer.files[0])
  }

  return (
    <div className="bg-white border-[1.5px] border-abu-mid rounded-2xl overflow-hidden shadow-md shadow-black/5">
      {/* Header */}
      <div className="px-5 py-3 bg-krem border-b border-abu-mid flex items-center justify-between">
        <p className="text-[13px] font-semibold text-hitam">📷 Periksa Kelengkapan Dokumen</p>
        <span className="text-[11px] text-abu font-light">Upload foto — data terbaca otomatis</span>
      </div>

      <div className="p-4 flex flex-col gap-3">
        {/* Drop zone */}
        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-7 text-center cursor-pointer transition-all
            ${dragOver ? 'border-merah bg-merah-lt' : 'border-abu-mid bg-abu-lt hover:border-merah hover:bg-merah-lt'}`}
        >
          <div className="text-4xl mb-3">🪪</div>
          {loading ? (
            <div>
              <p className="text-[13px] font-semibold text-hitam mb-1">Membaca dokumen...</p>
              <div className="flex justify-center gap-1 mt-2">
                {[0,150,300].map(d => (
                  <div key={d} className="w-2 h-2 rounded-full bg-merah animate-bounce-dot" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="text-[13px] font-semibold text-hitam mb-1">
                <RiUploadCloud2Line className="inline text-merah text-lg mr-1" />
                Ketuk untuk unggah foto KTP atau dokumen
              </p>
              <p className="text-[11px] text-abu font-light">Atau seret file ke sini</p>
              <div className="flex gap-2 justify-center mt-3 flex-wrap">
                {['JPG', 'PNG', 'PDF', 'HEIC'].map(t => (
                  <span key={t} className="px-2.5 py-0.5 bg-abu-mid rounded text-[10px] font-bold text-abu-dk">{t}</span>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Hasil OCR */}
        {hasil && (
          <div className="bg-krem rounded-xl p-4 border border-abu-mid">
            <p className="text-[10px] font-bold text-abu tracking-widest uppercase mb-3">✅ Data Berhasil Terbaca</p>
            {[
              { lbl: 'Nama',             val: hasil.nama,    ok: false },
              { lbl: 'Nomor KTP',        val: hasil.nik,     ok: false },
              { lbl: 'Tanggal Lahir',    val: hasil.tgl,     ok: false },
              { lbl: 'Alamat',           val: hasil.alamat,  ok: false },
              { lbl: 'Masa Berlaku',     val: hasil.berlaku, ok: true },
              { lbl: 'Hasil Pemeriksaan',val: hasil.status,  ok: true },
            ].map(r => (
              <div key={r.lbl} className="flex justify-between py-2 border-b border-abu-mid last:border-b-0 text-[12px]">
                <span className="text-abu font-light">{r.lbl}</span>
                <span className={`font-semibold ${r.ok ? 'text-hijau' : 'text-hitam'}`}>{r.val}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <input ref={fileRef} type="file" accept="image/*,.pdf" className="hidden" onChange={handleChange} />
    </div>
  )
}
