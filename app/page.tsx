import { LandingPage } from '@/components/sections/landing-page'
import { site } from '@/config/site'

export default function Page() {
  const business = { '@context': 'https://schema.org', '@type': 'AutoWash', name: site.name, description: 'Estética especializada em motocicletas em Goiânia.', telephone: '+55-62-99101-7449', address: { '@type': 'PostalAddress', addressLocality: 'Goiânia', addressRegion: 'GO', addressCountry: 'BR' }, areaServed: 'Goiânia' }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} /><LandingPage /></>
}
