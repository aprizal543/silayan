import { useState } from 'react'
import { AiOutlineLike, AiOutlineDislike, AiFillLike, AiFillDislike } from 'react-icons/ai'

function StepList({ steps }) {
  return (
    <div className="mt-2.5 flex flex-col gap-2">
      {steps.map((s, i) => (
        <div key={i} className="flex gap-2 items-start">
          <div className="w-[22px] h-[22px] bg-merah text-white rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
            {i + 1}
          </div>
          <p className="text-[12px] leading-relaxed text-hitam">{s}</p>
        </div>
      ))}
    </div>
  )
}

function FeedbackRow() {
  const [fb, setFb] = useState(null)
  return (
    <div className="flex items-center gap-2 mt-3">
      <span className="text-[10px] text-abu">
        {fb === 'ok' ? 'Terima kasih! Senang bisa membantu 😊'
         : fb === 'no' ? 'Terima kasih masukannya 🙏'
         : 'Apakah jawaban ini membantu?'}
      </span>
      {!fb && (
        <>
          <button
            onClick={() => setFb('ok')}
            className="w-7 h-7 rounded-lg border border-abu-mid bg-white flex items-center justify-center text-sm hover:bg-hijau-lt hover:border-hijau transition-all"
          >
            <AiOutlineLike className="text-abu text-sm" />
          </button>
          <button
            onClick={() => setFb('no')}
            className="w-7 h-7 rounded-lg border border-abu-mid bg-white flex items-center justify-center text-sm hover:bg-merah-lt hover:border-merah transition-all"
          >
            <AiOutlineDislike className="text-abu text-sm" />
          </button>
        </>
      )}
      {fb === 'ok' && <AiFillLike className="text-hijau text-base" />}
      {fb === 'no' && <AiFillDislike className="text-merah text-base" />}
    </div>
  )
}

export default function MessageBubble({ msg, onAsk }) {
  const isUser = msg.role === 'user'

  return (
    <div className={`flex gap-2 animate-fade-up ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-[10px] flex items-center justify-center text-sm flex-shrink-0 self-end
        ${isUser ? 'bg-biru' : 'bg-merah'}`}>
        {isUser ? '👤' : '🤖'}
      </div>

      {/* Konten */}
      <div className="max-w-[80%]">
        <div className={`px-4 py-3 rounded-2xl text-[13px] leading-relaxed
          ${isUser
            ? 'bg-biru text-white rounded-br-[4px]'
            : 'bg-white text-hitam border border-abu-mid shadow-sm rounded-bl-[4px]'
          }`}
        >
          {/* Teks intro dengan HTML */}
          <p dangerouslySetInnerHTML={{ __html: msg.intro || msg.text }} />

          {/* Langkah-langkah */}
          {msg.steps && <StepList steps={msg.steps} />}

          {/* Info strip */}
          {msg.info && (
            <div className="mt-2.5 px-3 py-2 bg-hijau-lt border-l-[3px] border-hijau rounded text-[11px] text-green-900 leading-relaxed">
              ℹ️ {msg.info}
            </div>
          )}

          {/* Sumber */}
          {msg.sumber && (
            <div className="mt-2 px-3 py-1.5 bg-biru-lt border-l-[3px] border-biru rounded text-[10px] text-biru font-medium">
              📌 Sumber: {msg.sumber}
            </div>
          )}

          {/* Saran pertanyaan */}
          {msg.saran && msg.saran.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {msg.saran.map((s) => (
                <button
                  key={s}
                  onClick={() => onAsk(s)}
                  className="px-3 py-1 bg-merah-lt text-merah border border-merah/20 rounded-full text-[11px] font-medium hover:bg-merah hover:text-white transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Feedback */}
          {!isUser && msg.showFeedback && <FeedbackRow />}
        </div>

        {/* Waktu */}
        <p className={`text-[10px] text-abu mt-1 px-1 ${isUser ? 'text-right' : ''}`}>
          {msg.time}
        </p>
      </div>
    </div>
  )
}
