import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Kontakt DJ Leeroy for booking av bryllup, firmafest eller butikk-event. Ring 907 94 938 eller send e-post til book@djleeroy.no.',
  alternates: { canonical: 'https://www.djleeroy.no/kontakt' },
}

export default function KontaktPage() {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20" aria-labelledby="kontakt-heading">
      <h1 id="kontakt-heading" className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-4">
        La oss ta en prat.
      </h1>

      <p className="text-white/70 text-lg leading-relaxed mb-12">
        En rask telefonsamtale med DJ Leeroy kan gjøre underverker for å planlegge ditt perfekte
        event. La oss diskutere dine spesifikke behov, musikkpreferanser og hvordan vi kan skape
        den beste atmosfæren. La oss starte samtalen som setter tonen for den store dagen.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Phone */}
        <a
          href="tel:+4790794938"
          className="group flex flex-col gap-2 bg-[#141414] border border-white/10 hover:border-[#c9a227]/60 rounded-xl p-8 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]"
          aria-label="Ring DJ Leeroy på 907 94 938"
        >
          <span className="text-3xl" aria-hidden="true">📞</span>
          <span className="text-sm uppercase tracking-wide text-white/50 mt-2">Telefon</span>
          <span className="text-xl font-bold text-white group-hover:text-[#c9a227] transition-colors">
            907 94 938
          </span>
          <span className="text-xs text-white/40">(Du kan gjerne kalle meg Kåre)</span>
        </a>

        {/* Email */}
        <a
          href="mailto:book@djleeroy.no"
          className="group flex flex-col gap-2 bg-[#141414] border border-white/10 hover:border-[#c9a227]/60 rounded-xl p-8 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]"
          aria-label="Send e-post til book@djleeroy.no"
        >
          <span className="text-3xl" aria-hidden="true">✉️</span>
          <span className="text-sm uppercase tracking-wide text-white/50 mt-2">E-post</span>
          <span className="text-xl font-bold text-white group-hover:text-[#c9a227] transition-colors break-all">
            book@djleeroy.no
          </span>
          <span className="text-xs text-white/40">Om telefonen er tom for strøm</span>
        </a>
      </div>

      <p className="mt-12 text-white/50 text-sm">
        Basert i Oslo og omegn. Org.nr: 984&nbsp;604&nbsp;122
      </p>
    </section>
  )
}
