import { jobsData } from '@/lib/jobs-data';

const rowTints = ['hover:bg-mint-vivid', 'hover:bg-sky-vivid', 'hover:bg-coral'];

export default function Jobs() {
  return (
    <section id="jobs" className="rounded-card bg-butter py-section">
      <div className="shell">
        <h2 className="reveal text-3xl">
          Where I’ve <span className="marker [--marker:theme(colors.coral)]">worked</span>
        </h2>
        <ol className="mt-gap">
          {jobsData.map((job, i) => (
            <li key={job.company} className="reveal border-t-2 border-ink/15 last:-mb-card">
              <div
                className={`glow -mx-gutter grid gap-x-gap gap-y-5 rounded-card px-gutter py-card transition-colors duration-200 [--fill:white] hover:text-ink md:grid-cols-[1fr_1.35fr] lg:-mx-6 lg:px-6 ${rowTints[i % rowTints.length]}`}
              >
                <div>
                  <h3 className="text-2xl">
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link font-bold"
                    >
                      {job.company}
                    </a>
                  </h3>
                  <p className="mt-2 font-semibold text-ink">{job.title}</p>
                  <p>{job.range}</p>
                </div>
                <ul className="max-w-[38em] list-disc space-y-3 pl-5 marker:text-ink">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
