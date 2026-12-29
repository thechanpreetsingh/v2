import Image from 'next/image';
import { featuredProjects } from '@/lib/featured-data';
import { projectId } from '@/lib/projects-data';
import ProjectLinks from '@/components/ProjectLinks';

const tints = [
  'bg-sky hover:bg-sky-vivid',
  'bg-mint hover:bg-mint-vivid',
  'bg-blush hover:bg-coral',
];

export default function Featured() {
  return (
    <section id="projects" className="shell mt-section">
      <h2 className="reveal text-3xl">
        Things I’ve <span className="marker [--marker:theme(colors.coral)]">built</span>
      </h2>
      <ul className="mt-gap grid gap-5 md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <li
            key={project.title}
            id={projectId(project.title)}
            className={`tile glow reveal flex flex-col overflow-hidden rounded-card hover:text-ink ${tints[i % tints.length]} ${
              i === 0 ? 'md:col-span-2 lg:grid lg:grid-cols-[1fr_1.35fr] lg:items-end' : ''
            }`}
          >
            <div className="grow p-card lg:self-center">
              <h3 className="text-2xl">{project.title}</h3>
              <p className="mt-3 max-w-[34em]">{project.description}</p>
              <p className="mb-3 mt-4 text-sm font-semibold text-ink">{project.tech.join(', ')}</p>
              <ProjectLinks {...project} />
            </div>
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              width={1360}
              height={620}
              className={`ml-card aspect-[2.2] w-[calc(100%-theme(spacing.card))] rounded-tl-2xl object-cover ${
                i === 0
                  ? 'mix-blend-multiply forced-colors:mix-blend-normal lg:ml-0 lg:mt-card lg:w-full'
                  : ''
              }`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
