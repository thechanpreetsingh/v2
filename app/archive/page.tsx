import Link from 'next/link';
import ProjectLinks from '@/components/ProjectLinks';
import { featuredProjects } from '@/lib/featured-data';
import { projectsData } from '@/lib/projects-data';
import { siteConfig } from '@/lib/config';

export const metadata = {
  title: 'Projects',
  alternates: { canonical: '/archive/' },
  description:
    'Every web project by Chanpreet Singh, full stack developer: React, Next.js, TypeScript and Node.js apps, with live demos and source code.',
  openGraph: {
    title: 'Projects | Chanpreet Singh',
    description:
      'Web apps and projects by Chanpreet Singh, with live demos and source code.',
    type: 'website',
    url: '/archive/',
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects | Chanpreet Singh',
    description:
      'Web apps and projects by Chanpreet Singh, with live demos and source code.',
  },
};

export default function Archive() {
  const allProjects = [
    ...featuredProjects.map((p) => ({ ...p, year: '2023' })),
    ...projectsData.map((p) => ({ ...p, year: '2022' })),
  ];

  return (
    <>
      <header className="rounded-b-card bg-cream pb-section pt-12">
        <div className="shell">
          <h1 className="text-hero">All projects</h1>
          <p className="mb-7 mt-5 text-lg">
            A list of things I've built, {allProjects.length} projects in total.
          </p>
          <Link href="/" className="link">
            Back to the home page
          </Link>
        </div>
      </header>

      <ul className="shell pt-gap">
        {allProjects.map((project) => (
          <li
            key={project.title}
            className="glow group grid gap-x-gap gap-y-1 border-b-2 border-line py-6 lg:grid-cols-[5rem_minmax(0,1fr)_1.35fr_12rem] lg:items-baseline"
          >
            <p className="w-fit rounded-full bg-butter px-3 py-1 text-sm font-semibold leading-tight text-ink transition-colors duration-200 group-hover:bg-coral">
              {project.year}
            </p>
            <h2 className="text-xl">
              <span className="sweep">{project.title}</span>
            </h2>
            <p>{project.tech.join(', ')}</p>
            <ProjectLinks {...project} />
          </li>
        ))}
      </ul>
    </>
  );
}
