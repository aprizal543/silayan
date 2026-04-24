import { useState, useRef, useEffect } from 'react'
import { RiMicLine, RiMicOffLine, RiAttachment2, RiSendPlaneFill } from 'react-icons/ri'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import { HINTS, JAWABAN, FALLBACK_SARAN, LAYANAN } from '../data/simulasi'

const nowStr = () => new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })

const PESAN_AWAL = {
  role: 'ai',
  intro: 'Halo! Saya <b>SiLayan</b>, asisten informasi layanan publik Indonesia. Saya siap membantu kamu dengan urusan e-KTP, BPJS, Izin Usaha, SIM, dan NPWP.',
  saran: ['Apa saja syarat membuat e-KTP baru?', 'Berapa iuran BPJS mandiri?', 'Cara daftar izin usaha NIB?'],
  showFeedback: false,
  time: nowStr(),
}

export default function ChatBox({ activeSvc, onScan, loggedIn, onNeedLogin }) {
  const [messages, setMessages]   = useState([PESAN_AWAL])
  const [input, setInput]         = useState('')
  const [isTyping, setIsTyping]   = useState(false)
  const [recording, setRecording] = useState(false)
  const msgsRef  = useRef(null)
  const inputRef = useRef(null)
  const fileRef  = useRef(null)

  const hints = HINTS[activeSvc] || []
  const svcLabel = LAYANAN.find(l => l.id === activeSvc)?.chip || ''

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
  }, [messages, isTyping])

  function findAnswer(q) {
    if (JAWABAN[q]) return JAWABAN[q]
    const key = Object.keys(JAWABAN).find(k =>
      q.toLowerCase().split(' ').some(w => w.length > 3 && k.toLowerCase().includes(w))
    )
    return key ? JAWABAN[key] : null
  }

  function addUserMsg(text) {
    setMessages(prev => [...prev, { role: 'user', text, time: nowStr() }])
  }

  function addAIMsg(ans) {
    setMessages(prev => [...prev, { role: 'ai', ...ans, showFeedback: true, time: nowStr() }])
  }

  function tanya(q) {
    if (!q.trim() || isTyping) return
    addUserMsg(q)
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const ans = findAnswer(q)
      if (ans) {
        addAIMsg(ans)
      } else {
        addAIMsg({
          intro: `Terima kasih sudah bertanya tentang "<b>${q}</b>".<br/><br/>Untuk pertanyaan ini, kamu juga bisa menghubungi langsung:<br/>📞 <b>Halo Kemendagri:</b> 1500-041 &nbsp;·&nbsp; 📞 <b>BPJS:</b> 165 &nbsp;·&nbsp; 📞 <b>Pajak:</b> 1500-200`,
          saran: FALLBACK_SARAN,
          showFeedback: true,
        })
      }
    }, 900 + Math.random() * 600)
  }

  function handleKirim() { tanya(input) }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleKirim() }
  }

  function handleUpload() {
    if (!loggedIn) { onNeedLogin('upload'); return }
    fileRef.current?.click()
  }

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    addUserMsg(`📎 Mengirim dokumen untuk diperiksa:\n${file.name} · ${(file.size / 1024).toFixed(0)} KB`)
    setIsTyping(true)
    onScan(true)
    setTimeout(() => {
      setIsTyping(false)
      addAIMsg({
        intro: 'Dokumen kamu berhasil diperiksa! 🎉',
        info:  'Nomor KTP valid — 16 digit sesuai format resmi. Semua data terbaca dengan jelas. Dokumen ini siap digunakan untuk keperluan administrasi.',
        saran: ['Tanya syarat e-KTP', 'Periksa dokumen lain'],
        showFeedback: true,
      })
    }, 2200)
  }

  function toggleVoice() {
    if (recording) {
      setRecording(false)
      return
    }
    setRecording(true)
    setTimeout(() => {
      setInput('Cara mengurus e-KTP yang hilang')
      setRecording(false)
    }, 2600)
  }

  return (
    <div className="bg-white border-[1.5px] border-abu-mid rounded-2xl overflow-hidden shadow-md shadow-black/5">

      {/* Header chat */}
      <div className="px-5 py-3.5 border-b border-abu-lt flex items-center gap-3 bg-white">
        <div className="w-10 h-10 bg-merah rounded-xl flex items-center justify-center text-lg flex-shrink-0">🤖</div>
        <div>
          <p className="text-[13px] font-semibold text-hitam">SiLayan</p>
          <p className="text-[11px] text-hijau font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-hijau rounded-full inline-block animate-pulse-dot" />
            Siap membantu kamu
          </p>
        </div>
        <div className="ml-auto">
          <span className="bg-abu-lt text-abu text-[10px] font-medium px-2.5 py-1 rounded-lg">{svcLabel}</span>
        </div>
      </div>

      {/* Pesan */}
      <div
        ref={msgsRef}
        className="px-4 py-4 flex flex-col gap-3.5 min-h-[340px] max-h-[440px] overflow-y-auto bg-krem"
      >
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} onAsk={tanya} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-abu-lt bg-white flex flex-col gap-2">
        {/* Hint chips */}
        <div className="flex gap-1.5 flex-wrap">
          {hints.map((h) => (
            <button
              key={h}
              onClick={() => tanya(h)}
              className="px-3 py-1 bg-abu-lt border border-abu-mid rounded-full text-[11px] text-abu-dk hover:border-merah hover:text-merah hover:bg-white transition-all"
            >
              {h}
            </button>
          ))}
        </div>

        {/* Baris input */}
        <div className="flex items-end gap-2">
          {/* Tombol mikrofon */}
          <button
            onClick={toggleVoice}
            title={recording ? 'Berhenti merekam' : 'Kirim pesan suara'}
            className={`w-11 h-11 rounded-xl border-[1.5px] flex items-center justify-center text-lg transition-all flex-shrink-0
              ${recording
                ? 'bg-merah-lt border-merah animate-rec-pulse'
                : 'bg-abu-lt border-abu-mid hover:border-merah hover:bg-merah-lt'
              }`}
          >
            {recording ? <RiMicOffLine className="text-merah text-xl" /> : <RiMicLine className="text-abu-dk text-xl" />}
          </button>

          {/* Text area */}
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => { setInput(e.target.value); e.target.style.height = ''; e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px' }}
            onKeyDown={handleKey}
            placeholder="Tulis pertanyaan kamu di sini..."
            rows={1}
            className="flex-1 bg-abu-lt border-[1.5px] border-abu-mid rounded-xl px-3.5 py-2.5 text-[13px] text-hitam resize-none outline-none min-h-[44px] max-h-[100px] focus:border-merah focus:bg-white transition-all placeholder-abu font-light"
          />

          {/* Tombol lampiran */}
          <button
            onClick={handleUpload}
            title="Unggah dokumen untuk diperiksa"
            className="w-11 h-11 rounded-xl border-[1.5px] border-abu-mid bg-abu-lt flex items-center justify-center hover:border-merah hover:bg-merah-lt transition-all flex-shrink-0"
          >
            <RiAttachment2 className="text-abu-dk text-xl" />
          </button>

          {/* Tombol kirim */}
          <button
            onClick={handleKirim}
            title="Kirim"
            className="w-11 h-11 rounded-xl bg-merah border-none flex items-center justify-center hover:bg-merah-mid hover:scale-105 active:scale-95 transition-all flex-shrink-0"
          >
            <RiSendPlaneFill className="text-white text-lg" />
          </button>

          <input ref={fileRef} type="file" accept="image/*,.pdf" className="hidden" onChange={handleFile} />
        </div>
      </div>
    </div>
  )
}
