'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { featuredProjects } from '@/lib/featured-data';
import { projectId, projectsData } from '@/lib/projects-data';
import { hoverTints, tints } from '@/lib/tints';
import { Icon } from '@/components/icons';
import Signature from '@/components/Signature';

const [about, experience, contact] = siteConfig.navLinks;
const resume = { name: 'Resume', url: siteConfig.resumeUrl };

const linkStyle =
  'flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-ink transition-colors duration-200';
const squareButton =
  'grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-sun text-ink transition-colors duration-200 hover:bg-coral';

function NavLink({ name, url, tint }: { name: string; url: string; tint: number }) {
  return (
    <li>
      <a
        href={url}
        {...(url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
        className={`${linkStyle} ${hoverTints[tint]}`}
      >
        {name}
      </a>
    </li>
  );
}

function BookCall({ className }: { className: string }) {
  return (
    <a
      href={siteConfig.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-brand ${className}`}
    >
      Book a call
    </a>
  );
}

function WorkLinks() {
  const columns = [
    { heading: 'Featured projects:', projects: featuredProjects, first: 0 },
    { heading: 'Smaller projects:', projects: projectsData, first: featuredProjects.length },
  ];

  return (
    <div className="grid gap-x-16 gap-y-8 md:grid-cols-2">
      {columns.map(({ heading, projects, first }) => (
        <div key={heading} className="flex flex-col">
          <p className="border-b border-line pb-3 font-display text-lg leading-tight">{heading}</p>
          <ul className="mt-4">
            {projects.map(({ title, icon }, i) => (
              <li key={title}>
                <a
                  href={`/#${projectId(title)}`}
                  className={`flex items-center gap-4 rounded-full px-3 py-1.5 text-lg leading-tight text-ink transition-colors duration-200 ${hoverTints[(first + i) % hoverTints.length]}`}
                >
                  <span
                    className={`blob-shape grid h-10 w-10 shrink-0 place-items-center ${tints[(first + i) % tints.length]}`}
                  >
                    <Icon name={icon} />
                  </span>
                  {title}
                </a>
              </li>
            ))}
          </ul>
          {first === 0 && (
            <p className="mt-auto px-3 pt-5 text-lg">
              <Link href="/archive" className="link">
                All projects <span aria-hidden="true">→</span>
              </Link>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Nav() {
  const sheet = useRef<HTMLDialogElement>(null);
  const work = useRef<HTMLDivElement>(null);

  return (
    <header
      className="rounded-t-card bg-cream print:hidden"
      // Any link in the header closes whichever menu it was in.
      onClick={(e) => {
        if (!(e.target as Element).closest('a')) return;
        sheet.current?.close();
        work.current?.hidePopover?.();
      }}
    >
      <div className="shell flex h-[4.75rem] items-center gap-3 xl:h-28">
        <Link href="/" aria-label="Chanpreet Singh, home" className="group mr-auto min-w-0 rounded-lg">
          <Signature className="relative -left-1.5 top-0.5 h-auto w-[clamp(13rem,64vw,17rem)] max-w-full xl:-left-2 xl:w-[21.5rem]" />
        </Link>

        <nav aria-label="Main" className="hidden xl:mr-3 xl:block">
          <ul className="flex text-sm">
            <NavLink {...about} tint={0} />
            <li className="relative">
              <button
                type="button"
                popoverTarget="work-menu"
                className={`${linkStyle} ${hoverTints[1]}`}
              >
                My work
                <Icon name="Chevron" className="chevron h-4 w-4" />
              </button>
              <div
                ref={work}
                id="work-menu"
                popover="auto"
                // Keyboard focus moving on closes the panel; its own button toggles it.
                onBlur={({ relatedTarget: next, currentTarget: panel }) => {
                  if (next && !panel.contains(next) && !next.hasAttribute('popovertarget'))
                    panel.hidePopover?.();
                }}
                className="work-menu absolute inset-x-0 bottom-auto top-[7.25rem] mx-auto my-0 w-[min(49.5rem,calc(100%-2rem))] rounded-card bg-white p-12 font-medium text-ink shadow-[0_2rem_4rem_-1rem_rgba(120,96,72,0.35)]"
              >
                <WorkLinks />
              </div>
            </li>
            <NavLink {...experience} tint={2} />
            <NavLink {...contact} tint={3} />
            <NavLink {...resume} tint={4} />
          </ul>
        </nav>

        <BookCall className="hidden min-h-[2.875rem] px-6 py-2 text-sm sm:inline-flex" />
        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => sheet.current?.showModal()}
          className={`${squareButton} xl:hidden`}
        >
          <Icon name="Menu" className="h-6 w-6" />
        </button>
      </div>

      <dialog
        ref={sheet}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-cream px-edge pt-2 font-medium text-ink sm:pt-4"
      >
        <div className="shell flex h-[4.75rem] items-center justify-between">
          <p aria-hidden="true" className="font-display text-xl">
            Menu
          </p>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => sheet.current?.close()}
            className={squareButton}
          >
            <Icon name="Close" className="h-6 w-6" />
          </button>
        </div>
        <nav aria-label="Main" className="shell pb-10">
          <ul className="rounded-card bg-white p-4 font-display text-2xl">
            <NavLink {...about} tint={0} />
            <li>
              <details>
                <summary
                  className={`${linkStyle} ${hoverTints[1]} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
                >
                  My work
                  <Icon name="Chevron" className="chevron h-6 w-6" />
                </summary>
                <div className="px-3 py-5 font-sans">
                  <WorkLinks />
                </div>
              </details>
            </li>
            <NavLink {...experience} tint={2} />
            <NavLink {...contact} tint={3} />
            <NavLink {...resume} tint={4} />
          </ul>
          <BookCall className="mt-5 w-full" />
        </nav>
      </dialog>
    </header>
  );
}
