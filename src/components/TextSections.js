import Link from 'next/link'

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

// Splitting on LINK yields text, label, url, text, label, url, ...
function RichText({ children }) {
  const parts = children.split(LINK)
  return parts.map((part, i) => {
    if (i % 3 === 0) return part
    if (i % 3 === 2) return null
    const href = parts[i + 1]
    const className = 'text-foreground underline underline-offset-4 hover:opacity-80'
    if (href.startsWith('/')) return <Link key={i} href={href} className={className}>{part}</Link>
    const external = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return <a key={i} href={href} className={className} {...external}>{part}</a>
  })
}

/** Renders `[{ heading, body?, list?, faq? }]` copy from src/data; text accepts [label](url) links. */
export function TextSections({ sections }) {
  return sections.map(({ heading, body = [], list, faq }) => {
    // A paragraph ending in ":" introduces the list; otherwise it follows it
    const lead = body.filter((p) => p.endsWith(':'))
    const rest = body.filter((p) => !p.endsWith(':'))
    return (
      <div key={heading} className="mt-10 space-y-4">
        <h2 className="text-2xl text-foreground normal-case!">{heading}</h2>
        {lead.map((p) => <p key={p}><RichText>{p}</RichText></p>)}
        {list && (
          <ul className="list-disc pl-5 space-y-2">
            {list.map((item) => <li key={item}><RichText>{item}</RichText></li>)}
          </ul>
        )}
        {rest.map((p) => <p key={p}><RichText>{p}</RichText></p>)}
        {faq?.map(({ q, a }) => (
          <div key={q}>
            <h3 className="text-lg text-foreground normal-case!">{q}</h3>
            <p className="mt-1"><RichText>{a}</RichText></p>
          </div>
        ))}
      </div>
    )
  })
}
