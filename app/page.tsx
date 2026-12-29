import { siteConfig } from '@/lib/config'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Jobs from '@/components/sections/Jobs'
import Featured from '@/components/sections/Featured'
import Projects from '@/components/sections/Projects'
import Contact from '@/components/sections/Contact'

// Tells search engines who this site is about, and which profiles are the same person.
const person = `${siteConfig.url}/#person`
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      alternateName: ['CP Singh', 'chanpreetsingh.com'],
      inLanguage: 'en',
      publisher: { '@id': person },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteConfig.url}/#profile`,
      url: `${siteConfig.url}/`,
      name: siteConfig.title,
      isPartOf: { '@id': `${siteConfig.url}/#website` },
      mainEntity: {
        '@type': 'Person',
        '@id': person,
        name: siteConfig.name,
        alternateName: ['CP Singh', 'thechanpreetsingh'],
        url: `${siteConfig.url}/`,
        image: `${siteConfig.url}/images/chanpreet-singh.jpg`,
        description: siteConfig.description,
        jobTitle: 'Full Stack Developer',
        worksFor: { '@type': 'Organization', name: 'OnceHub', url: 'https://www.oncehub.com/' },
        address: { '@type': 'PostalAddress', addressCountry: 'IN' },
        email: `mailto:${siteConfig.email}`,
        knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Angular', 'JavaScript'],
        sameAs: siteConfig.socialMedia.map(({ url }) => url),
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <About />
      <Jobs />
      <Featured />
      <Projects />
      <Contact />
    </>
  )
}
