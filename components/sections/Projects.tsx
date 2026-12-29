import Link from 'next/link';
import { projectId, projectsData } from '@/lib/projects-data';
import { hoverTints } from '@/lib/tints';
import ProjectLinks from '@/components/ProjectLinks';

export default function Projects() {
  return (
    <section className="mt-section rounded-card bg-lilac py-section">
      <div className="shell">
        <div className="reveal flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 className="text-2xl">Smaller projects</h2>
          <Link href="/archive" className="link">
            See everything in the archive
          </Link>
        </div>
        <ul className="mt-gap grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-5">
          {projectsData.map((project, i) => (
            <li
              key={project.title}
              id={projectId(project.title)}
              className={`tile glow reveal rounded-card bg-white p-card hover:text-ink ${hoverTints[i % hoverTints.length]}`}
            >
              <h3 className="text-xl">{project.title}</h3>
              <p className="mb-2 mt-2">{project.description}</p>
              <ProjectLinks {...project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
