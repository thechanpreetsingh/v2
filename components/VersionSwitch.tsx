/** Leads to the previous site, a frozen build in public/v2. */
export default function VersionSwitch() {
  return (
    <nav
      aria-label="Site version"
      className="fixed bottom-4 left-1/2 z-10 flex -translate-x-1/2 rounded-full border border-line bg-white p-1 text-sm shadow-lg print:hidden"
    >
      <span aria-current="true" className="version-knob rounded-full bg-ink px-4 py-1 text-white">
        v3
      </span>
      <a
        href="/v2/"
        aria-label="v2, the previous version of this site"
        className="rounded-full px-4 py-1 text-ink transition-colors duration-200 hover:bg-sun"
      >
        v2
      </a>
    </nav>
  );
}
