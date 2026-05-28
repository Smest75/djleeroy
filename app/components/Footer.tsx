import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-3 gap-8 text-sm text-white/60">
        <div>
          <p className="font-bold text-white tracking-widest uppercase mb-2">DJ LEEROY</p>
          <p>Kåre Pedersen</p>
          <p>Oslo og omegn</p>
          <p>Org.nr: 984&nbsp;604&nbsp;122</p>
        </div>

        <nav aria-label="Fotnav">
          <p className="font-semibold text-white mb-2 uppercase tracking-wide">Sider</p>
          <ul className="space-y-1 list-none m-0 p-0" role="list">
            <li><Link href="/" className="hover:text-[#c9a227] transition-colors">Hjem</Link></li>
            <li><Link href="/om-dj-leeroy" className="hover:text-[#c9a227] transition-colors">Om DJ Leeroy</Link></li>
            <li><Link href="/kontakt" className="hover:text-[#c9a227] transition-colors">Kontakt</Link></li>
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-white mb-2 uppercase tracking-wide">Kontakt</p>
          <p>
            <a href="mailto:book@djleeroy.no" className="hover:text-[#c9a227] transition-colors">
              book@djleeroy.no
            </a>
          </p>
          <p>
            <a href="tel:+4790794938" className="hover:text-[#c9a227] transition-colors">
              +47 907 94 938
            </a>
          </p>
          <p className="mt-2">
            <a
              href="https://www.facebook.com/djleeroy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c9a227] transition-colors"
            >
              Facebook
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-white/10 text-xs text-white/30 text-center">
        © {new Date().getFullYear()} DJ Leeroy – Kåre Pedersen. Alle rettigheter forbeholdt.
      </div>
    </footer>
  )
}
