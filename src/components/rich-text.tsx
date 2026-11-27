export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[A-Z_]+\])/g)
  return (
    <>
      {parts.map((part, index) =>
        /^\[[A-Z_]+\]$/.test(part) ? (
          <span key={`${part}-${index}`} className="token">
            {part}
          </span>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  )
}
