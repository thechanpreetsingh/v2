import Image from 'next/image';
import { siteConfig } from '@/lib/config';

export default function Hero() {
  return (
    <section className="overflow-x-clip rounded-b-card bg-cream pb-section pt-[clamp(0.25rem,12vh_-_4.5rem,3.5rem)]">
      <div className="shell grid items-center gap-gap md:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0 md:min-w-min">
          <h1 className="text-hero">
            Hey, I’m <span className="min-[360px]:whitespace-nowrap">Chanpreet Singh.</span>{' '}
            I&nbsp;build web apps, <span className="marker">front to back</span>.
          </h1>
          <p className="mt-7 max-w-[34em] text-lg">
            I'm a full stack developer and software engineer in India, working with React, Next.js,
            TypeScript, Node.js and Angular. Right now I'm a senior engineer at{' '}
            <a
              href="https://www.oncehub.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              OnceHub
            </a>
            , building scheduling products.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand"
            >
              Book a call
            </a>
            <a href="#projects" className="btn btn-white">
              See my work
            </a>
          </div>
        </div>

        <div className="glow group relative mx-auto mt-6 w-4/5 max-w-[27rem] md:mt-0 md:w-full">
          <div className="blob absolute -right-[7%] -top-[5%] h-1/2 w-1/2 bg-coral transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-[6%] motion-safe:group-hover:translate-x-[8%]" />
          <div className="blob absolute -bottom-[6%] -left-[6%] h-3/5 w-3/5 bg-mint transition-[transform,background-color] duration-500 ease-out group-hover:bg-mint-vivid motion-safe:group-hover:-translate-x-[6%] motion-safe:group-hover:translate-y-[6%]" />
          <div className="blob blob-slow absolute inset-0 -rotate-6 scale-[1.05] bg-sun" />
          <Image
            src="/images/chanpreet-singh.jpg"
            alt="Chanpreet Singh, full stack developer"
            width={853}
            height={815}
            priority
            className="blob relative aspect-[9/10] w-full object-cover object-[92%_50%]"
          />
        </div>
      </div>
    </section>
  );
}
