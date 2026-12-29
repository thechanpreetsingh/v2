import { siteConfig } from '@/lib/config';
import { hoverTints } from '@/lib/tints';
import { Icon } from '@/components/icons';

export default function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-6 pb-24 pt-10 text-sm">
      <p>Designed and built by Chanpreet Singh</p>
      <ul className="-mx-3 flex">
        {siteConfig.socialMedia.map(({ name, url }, i) => (
          <li key={name}>
            <a
              href={url}
              aria-label={name}
              target="_blank"
              rel="noopener noreferrer"
              className={`grid h-11 w-11 place-items-center rounded-full text-ink transition-colors duration-200 ${hoverTints[i % hoverTints.length]}`}
            >
              <Icon name={name} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
