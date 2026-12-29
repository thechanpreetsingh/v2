import { hoverTints, tints } from '@/lib/tints';

const skills = [
  'JavaScript (ES6+)',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Angular',
  'React',
  'PostgreSQL',
  'Data Structures',
  'MySQL',
];

export default function About() {
  return (
    <section id="about" className="shell py-section">
      <div className="reveal grid gap-gap md:grid-cols-[1fr_1.35fr]">
        <h2 className="text-3xl">
          A bit <span className="marker [--marker:theme(colors.mint-vivid)]">about me</span>
        </h2>
        <div>
          <div className="max-w-[36em] space-y-5 text-lg">
            <p>
              I'm a self-taught developer who works across the full stack. I care about performance,
              accessibility and modern design, and about making things people find easy to use.
            </p>
            <p>
              I've worked at{' '}
              <a
                href="https://www.tcs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Tata Consultancy Services
              </a>{' '}
              and{' '}
              <a
                href="https://www.techmahindra.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Tech Mahindra
              </a>
              . These days I build accessible, inclusive scheduling products at{' '}
              <a
                href="https://www.oncehub.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                OnceHub
              </a>
              , for enterprise clients around the world.
            </p>
          </div>

          <h3 className="mt-12 text-xl">What I’ve been working with</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {skills.map((skill, i) => (
              <li
                key={skill}
                className={`glow rounded-full px-5 py-2.5 font-semibold leading-tight text-ink transition-colors duration-200 ${tints[i % tints.length]} ${hoverTints[i % tints.length]}`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
