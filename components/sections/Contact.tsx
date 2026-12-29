import { siteConfig } from '@/lib/config';

export default function Contact() {
  return (
    <section id="contact" className="shell mt-gap">
      <div className="reveal relative isolate overflow-hidden rounded-card bg-coral px-card py-section text-center text-ink">
        <div className="blob absolute left-[12%] top-0 -z-10 h-[clamp(5.5rem,15vw,13.5rem)] w-[clamp(5.5rem,15vw,13.5rem)] -translate-y-1/2 bg-sun" />
        <div className="blob blob-slow absolute bottom-0 right-[10%] -z-10 h-[clamp(6.5rem,18vw,16rem)] w-[clamp(6.5rem,18vw,16rem)] translate-y-[55%] bg-mint" />
        <h2 className="text-hero">Say hello</h2>
        <p className="mx-auto mt-6 max-w-[32em] text-balance text-lg">
          I'm looking for new opportunities, and my inbox is always open. If you have a question or
          just want to say hi, I'll do my best to get back&nbsp;to&nbsp;you.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${siteConfig.email}`} className="btn max-w-full bg-ink text-white hover:bg-sun hover:text-ink max-[359px]:text-sm print:bg-transparent print:text-ink">
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white"
          >
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
}
