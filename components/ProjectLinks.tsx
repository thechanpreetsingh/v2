type Props = { title: string; github?: string; external?: string }

export default function ProjectLinks({ title, github, external }: Props) {
  const links = [
    { label: 'Live demo', url: external },
    { label: 'Code', url: github },
  ].filter((link) => link.url)

  return (
    <div className="flex flex-wrap gap-x-6 text-sm">
      {links.map(({ label, url }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${title}`}
          className="link py-1.5"
        >
          {label}
        </a>
      ))}
    </div>
  )
}
