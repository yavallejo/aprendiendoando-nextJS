/**
 * The seven amber keys of the home keyboard, in chevron order.
 * Slugs that are not published yet are ignored. Juegos has no articles.
 */
export const TOPICS = [
  {
    key: 'g',
    id: 'git',
    slugs: ['resolver-conflictos-git-con-fork-mac', 'instalar-git-mac-homebrew', 'claves-ssh-github-mac'],
  },
  {
    key: 't',
    id: 'terminal',
    slugs: ['warp-terminal-mac', 'iconos-powerlevel10k-terminal-cursor-vscode', 'instalar-node-nvm-mac'],
  },
  {
    key: 'r',
    id: 'raycast',
    slugs: [
      'primeros-pasos-raycast-mac',
      'extensiones-raycast-desarrolladores',
      'snippets-quicklinks-raycast',
      'evitar-que-mac-se-duerma-amphetamine-raycast',
    ],
  },
  {
    key: 'c',
    id: 'cursor',
    slugs: ['primer-proyecto-cursor-github', 'reglas-cursor-wordpress', 'perfiles-cursor-wordpress-shopify-react'],
  },
  {
    key: 'v',
    id: 'vscode',
    slugs: ['live-server-vscode', 'stubs-wordpress-cursor-vscode', 'configurar-php-validate-executablepath-vscode'],
  },
  {
    key: 'w',
    id: 'wordpress',
    slugs: [
      'instalar-wordpress-local-mac',
      'campo-repetidor-acf-wordpress',
      'campos-condicionales-contact-form-7',
      'contenido-de-prueba-wordpress',
      'migrar-wordpress-migrate-guru',
    ],
  },
  { key: 'j', id: 'juegos', slugs: [] },
]

/** All seven topics in order, each with its published articles. */
export function groupPosts(posts) {
  const bySlug = new Map(posts.map((post) => [post.slug, post]))
  return TOPICS.map(({ key, id, slugs }) => {
    const published = slugs
      .filter((slug) => bySlug.has(slug))
      .map((slug) => ({ slug, title: bySlug.get(slug).title }))
    return { key, id, count: published.length, posts: published }
  })
}
