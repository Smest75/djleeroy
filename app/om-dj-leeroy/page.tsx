import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Om DJ Leeroy',
  description:
    'Bli kjent med Kåre Pedersen – DJ Leeroy. 20 års erfaring som profesjonell DJ i Oslo. Spesialist på bryllup, firmafester og jubileer.',
  alternates: { canonical: 'https://www.djleeroy.no/om-dj-leeroy' },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kåre Pedersen',
  alternateName: 'DJ Leeroy',
  jobTitle: 'Profesjonell DJ',
  url: 'https://www.djleeroy.no/om-dj-leeroy',
  image: 'https://www.djleeroy.no/images/dj-leeroy.jpg',
  worksFor: { '@type': 'LocalBusiness', name: 'DJ Leeroy', url: 'https://www.djleeroy.no' },
  address: { '@type': 'PostalAddress', addressLocality: 'Oslo', addressCountry: 'NO' },
  sameAs: ['https://www.facebook.com/djleeroy'],
}

export default function OmPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero */}
      <section className="relative h-64 sm:h-80 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/dj-leeroy.jpg"
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-[#0a0a0a]" />
      </section>

      {/* Bio */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12" aria-labelledby="om-heading">
        <h1 id="om-heading" className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-8">
          Velkommen til DJ LEEROYs verden!
        </h1>

        <div className="prose prose-invert max-w-none space-y-6 text-white/80 leading-relaxed text-base sm:text-lg">
          <p>
            Med 20 års erfaring som profesjonell DJ har Kåre Pedersen, også kjent som DJ Leeroy,
            satt sitt preg på utallige bryllup, firmafester og store jubileer.
          </p>
          <p>
            Han vokste opp på 80-tallet, og hans forkjærlighet for gode rytmer og klassiske hits gir
            hver fest en unik energi. Spesialisert på å lese rommet, sørger DJ Leeroy for at både
            unge og gamle finner sin plass på dansegulvet.
          </p>
          <p className="italic text-white/60">
            Og en gang klarte han å få selv onkel Knut til å danse til &ldquo;Electric Boogie&rdquo;!
          </p>
          <p>
            Klar for en uforglemmelig kveld? DJ Leeroy har musikken som får hjertet til å slå og
            føttene til å danse.
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/kontakt"
            className="inline-block bg-[#c9a227] text-black font-bold px-8 py-4 rounded uppercase tracking-wide text-sm hover:bg-[#e8c84a] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]"
          >
            Kontakt DJ Leeroy
          </Link>
        </div>
      </article>

      {/* Betingelser */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-20" aria-labelledby="betingelser-heading">
        <div className="border border-white/10 rounded-xl p-8 bg-[#141414]">
          <h2 id="betingelser-heading" className="text-xl font-bold uppercase tracking-widest mb-4">
            Betingelser og betaling
          </h2>
          <p className="text-white/70 leading-relaxed">
            Priser for DJ Leeroys tjenester varierer basert på arrangementets type, varighet og sted.
            Vi tilbyr også ekstra tjenester som live musikere, for eksempel en saxofonist, for å heve
            stemningen. Alt nødvendig utstyr er inkludert, slik at du kan nyte en bekymringsfri fest.
          </p>
          <p className="text-white/70 leading-relaxed mt-4">
            Vennligst kontakt oss for en skreddersydd pris og flere detaljer. DJ Leeroy ser frem til
            å gjøre ditt event minneverdig!
          </p>
          <a
            href="tel:+4790794938"
            className="mt-6 inline-block text-[#c9a227] font-semibold hover:text-[#e8c84a] transition-colors"
          >
            Ring 907 94 938 for pristilbud →
          </a>
        </div>
      </section>
    </>
  )
}
