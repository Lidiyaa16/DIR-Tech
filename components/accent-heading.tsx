type AccentHeadingProps = {
  as: 'h1' | 'h2' | 'h3'
  title: string
  className?: string
  accentWords?: number
}

export function AccentHeading({
  as: Heading,
  title,
  className,
  accentWords = 2,
}: AccentHeadingProps) {
  const words = title.trim().split(/\s+/)
  const supportsAccent = !/[\u1200-\u137f]/.test(title) && words.length > accentWords
  const splitAt = supportsAccent ? words.length - accentWords : words.length
  const lead = words.slice(0, splitAt).join(' ')
  const accent = words.slice(splitAt).join(' ')

  return (
    <Heading className={className}>
      {lead}
      {lead && accent && ' '}
      {accent && <span className="font-serif-accent">{accent}</span>}
    </Heading>
  )
}
