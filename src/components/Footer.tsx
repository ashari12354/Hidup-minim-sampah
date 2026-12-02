export function Footer() {
  return (
    <footer className="border-t border-[#15221B]/10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#15221B]/10">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#kampanye"
              className="font-display text-xl font-semibold tracking-tight text-[#15221B]"
            >
              Niskala Bumi
            </a>
            <p className="text-sm leading-relaxed text-[#4C5B52] max-w-sm">
              Inisiatif edukasi minim sampah dan kolektif perlengkapan guna ulang buatan perajin
              lokal di Bandung, Yogyakarta, Pekalongan, dan Bali.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#15221B]">Navigasi</p>
            <ul className="space-y-2 text-sm text-[#4C5B52]">
              <li>
                <a href="#kampanye" className="hover:text-[#15221B] transition-colors">
                  Kampanye Minim Sampah
                </a>
              </li>
              <li>
                <a href="#edukasi" className="hover:text-[#15221B] transition-colors">
                  Edukasi 5R & Kalkulator
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-[#15221B] transition-colors">
                  Katalog Produk
                </a>
              </li>
              <li>
                <a href="#komitmen" className="hover:text-[#15221B] transition-colors">
                  Komitmen 30 Hari
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#15221B]">
              Studio & Pengiriman Bebas Plastik
            </p>
            <p className="text-sm text-[#4C5B52] leading-relaxed">
              Jl. Cihapit No. 28, Bandung 40114
              <br />
              halo@niskalabumi.id · Senin–Sabtu, 09.00–17.00 WIB
            </p>
            <p className="text-xs text-[#4C5B52]">
              Seluruh pesanan dikemas dengan kardus daur ulang, kertas sarang lebah, dan lakban
              kertas berbahan pati.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4C5B52]">
          <span>© 2026 Niskala Bumi. Hak cipta dilindungi.</span>
          <span>Dirancang untuk kebiasaan harian yang lestari.</span>
        </div>
      </div>
    </footer>
  );
}
