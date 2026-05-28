import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'DJ Leeroy – Profesjonell DJ i Oslo',
  description:
    'Når du ønsker en DJ som virkelig forstår stemningen. Bryllup, firmafester og butikk-eventer i Oslo og omegn.',
  alternates: { canonical: 'https://www.djleeroy.no' },
}

const services = [
  {
    image: '/images/corporate_event.png',
    alt: 'DJ på firmafest med folkemengde som danser',
    title: 'Firmafester og kundeeventer',
    body: 'La en profesjonell DJ sette stemningen til ditt neste event. DJ Leeroy sikrer at både kunder og kolleger får en groovy opplevelse.',
    cta: 'Ring for en prat om firmafesten',
  },
  {
    image: '/images/wedding.png',
    alt: 'Bryllupspar på dansegulvet',
    title: 'Bryllup',
    body: 'Forvandle bryllupet ditt til en magisk kveld. DJ Leeroy skaper den perfekte atmosfæren og spiller musikken som både du og gjestene dine vil elske.',
    cta: 'Ring for en prat om bryllupet',
  },
  {
    image: '/images/store_event.png',
    alt: 'DJ på butikk-event med kunder',
    title: 'Butikk- og pop-up-eventer',
    body: 'Gjør butikk- eller pop-up-eventet til en fest med fengende musikk. DJ Leeroy skaper atmosfæren som får kundene til å føle seg spesielle.',
    cta: 'Ring for en prat om butikk-eventet',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative h-[90vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <Image
          src="/images/hero.jpg"
          alt="Dansende folkemengde på konsert med DJ Leeroy"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 px-4 max-w-3xl mx-auto">
          <h1
            id="hero-heading"
            className="text-4xl sm:text-6xl font-bold tracking-widest uppercase mb-6 text-white"
          >
            DJ LEEROY
          </h1>
          <p className="text-lg sm:text-2xl text-white/90 mb-4 leading-relaxed">
            Når du ønsker en DJ som virkelig{' '}
            <em className="not-italic text-[#c9a227] font-semibold">forstår stemningen</em>
          </p>
          <p className="text-base sm:text-lg text-white/75 mb-8 max-w-xl mx-auto">
            Med gode referanser, et solid omdømme og dokumenterte leveranser fra både bryllup og
            firmafester, leverer han musikkopplevelser som får folk til å danse og bli værende på
            gulvet.
          </p>
          <Link
            href="/kontakt"
            className="inline-block bg-[#c9a227] text-black font-bold px-8 py-4 rounded uppercase tracking-wide text-sm hover:bg-[#e8c84a] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]"
          >
            Ta kontakt
          </Link>
        </div>
      </section>

      {/* Intro pitch */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
          Profesjonalitet, kvalitet og musikalsk teft er kjernen i alt han gjør – enten det er en
          elegant bryllupsfeiring eller en energisk firmafest. DJ Leeroy skaper{' '}
          <strong className="text-white">den rette atmosfæren – til rett tid</strong>, og sørger for
          at din kveld blir unik, personlig og uforglemmelig.
        </p>
      </section>

      {/* Services */}
      <section
        className="max-w-6xl mx-auto px-4 sm:px-6 pb-20"
        aria-labelledby="services-heading"
      >
        <h2
          id="services-heading"
          className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-center mb-12"
        >
          Hva trenger du DJ til?
        </h2>
        <ul className="grid sm:grid-cols-3 gap-8 list-none m-0 p-0" role="list">
          {services.map(({ image, alt, title, body, cta }) => (
            <li
              key={title}
              className="bg-[#141414] rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-[#c9a227]/40 transition-colors"
            >
              <div className="relative h-56">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold mb-3">{title}</h3>
                <p className="text-white/70 text-sm leading-relaxed flex-1">{body}</p>
                <a
                  href="tel:+4790794938"
                  className="mt-5 inline-block text-[#c9a227] text-sm font-semibold hover:text-[#e8c84a] transition-colors"
                >
                  {cta} →
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonial */}
      <section
        className="bg-[#141414] border-y border-white/10 py-16 px-4 sm:px-6"
        aria-labelledby="testimonial-heading"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 id="testimonial-heading" className="sr-only">
            Kundeanmeldelse
          </h2>
          <figure>
            <blockquote className="text-white/85 text-lg sm:text-xl leading-relaxed italic">
              &ldquo;Festen ble helt PERFEKT på alle måter! Alle storkoste seg MAX. De kan ikke
              huske at de har hatt det så gøy. Det var full fres fra start til slutt. 10/10. Kunne
              ikke blitt bedre.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[#c9a227] font-semibold">— Mette</figcaption>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-widest mb-4">
          Klar for en uforglemmelig kveld?
        </h2>
        <p className="text-white/70 mb-8 max-w-lg mx-auto">
          Ta kontakt for en uforpliktende prat om ditt arrangement.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+4790794938"
            className="inline-block bg-[#c9a227] text-black font-bold px-8 py-4 rounded uppercase tracking-wide text-sm hover:bg-[#e8c84a] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]"
          >
            Ring 907 94 938
          </a>
          <a
            href="mailto:book@djleeroy.no"
            className="inline-block border border-white/30 text-white font-bold px-8 py-4 rounded uppercase tracking-wide text-sm hover:border-white hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Send e-post
          </a>
        </div>
      </section>
    </>
  )
}
