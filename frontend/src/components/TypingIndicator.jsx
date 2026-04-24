export default function TypingIndicator() {
  return (
    <div className="flex gap-2 animate-fade-up">
      <div className="w-8 h-8 rounded-[10px] bg-merah flex items-center justify-center text-sm flex-shrink-0 self-end">
        🤖
      </div>
      <div className="px-4 py-3 bg-white border border-abu-mid rounded-2xl rounded-bl-[4px] shadow-sm flex gap-1.5 items-center">
        {[0, 200, 400].map((delay) => (
          <div
            key={delay}
            className="w-2 h-2 rounded-full bg-abu animate-bounce-dot"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
