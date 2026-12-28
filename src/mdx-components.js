import Link from 'next/link'

function MdxLink({ href = '', ...props }) {
  if (href.startsWith('/') || href.startsWith('#')) return <Link href={href} {...props} />
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
}

// Required by @next/mdx. Element styles live under .article in globals.css
export function useMDXComponents(components) {
  return { a: MdxLink, ...components }
}
