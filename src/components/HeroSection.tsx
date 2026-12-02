import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, IMPACT_METRICS } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="kampanye" className="border-b border-[#15221B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* Asymmetric 2-column split with matched height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#4C5B52] mb-5">
                Gerakan Minim Sampah · Indonesia · Sejak 2024
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#15221B] max-w-xl">
                Mulai hidup minim sampah dari kebiasaan kecil di rumah.
              </h1>

              <p className="mt-6 text-base leading-relaxed text-[#4C5B52] max-w-[54ch]">
                Rata-rata rumah tangga perkotaan menghasilkan lebih dari 1,8 kg sampah per hari.
                Kami menghadirkan panduan praktis prinsip 5R, kalkulator dampak rumah tangga,
                dan perlengkapan guna ulang buatan perajin lokal agar transisi keberlanjutan
                terasa wajar dijalani setiap hari.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#15221B]/10 flex flex-wrap items-center gap-6">
              <a
                href="#katalog"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Jelajahi Katalog</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#edukasi"
                className="inline-flex items-center py-2 text-sm font-medium text-[#15221B] border-b border-[#15221B]/30 hover:border-[#1B4332] hover:text-[#1B4332] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
              >
                Pelajari Prinsip 5R
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] rounded-xl overflow-hidden border border-[#15221B]/10 bg-[#EEF1EC]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Meja dapur modern Indonesia bermandikan sinar matahari pagi dengan stoples kaca isi ulang, kantong belanja katun organik, dan peralatan bambu"
                className="w-full h-full lg:h-full object-cover"
                fallbackLabel="Dapur Minim Sampah Niskala Bumi"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#15221B]/80 via-[#15221B]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs text-[#F7F8F5]/85">
                  Dapur Refill & Curah · Koleksi Perajin Bandung, Yogyakarta & Bali
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantified impact strip directly adjacent to hero claims */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-[#15221B]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1.5">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium tracking-tight text-[#15221B]">
                {metric.value}
              </p>
              <p className="text-sm leading-snug text-[#4C5B52]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
