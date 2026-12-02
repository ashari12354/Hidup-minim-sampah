import { useState } from 'react';
import { ArrowRight, BookOpen, Minus, Plus } from 'lucide-react';
import {
  EDUCATION_ARTICLES,
  FIVE_R_PILLARS,
  formatIDR,
  type EducationArticle,
} from '../data/content';

interface EducationSectionProps {
  onSelectArticle: (article: EducationArticle) => void;
}

export function EducationSection({ onSelectArticle }: EducationSectionProps) {
  const [activePillarId, setActivePillarId] = useState(FIVE_R_PILLARS[0].id);

  // Household weekly single-use calculator state
  const [bottlesPerWeek, setBottlesPerWeek] = useState(5);
  const [bagsPerWeek, setBagsPerWeek] = useState(8);
  const [coffeeCupsPerWeek, setCoffeeCupsPerWeek] = useState(3);
  const [liquidSoapPerMonth, setLiquidSoapPerMonth] = useState(2);

  const activePillar =
    FIVE_R_PILLARS.find((p) => p.id === activePillarId) || FIVE_R_PILLARS[0];

  // Realistic waste & savings math per year
  // PET bottle ~25g, Rp 5.000; plastic bag ~8g, Rp 500; lined cup+lid ~18g, Rp 3.000 discount/avoidance; HDPE soap bottle ~55g, Rp 18.000 savings via solid bar
  const plasticKgPerYear =
    (bottlesPerWeek * 52 * 0.025) +
    (bagsPerWeek * 52 * 0.008) +
    (coffeeCupsPerWeek * 52 * 0.018) +
    (liquidSoapPerMonth * 12 * 0.055);

  const itemsPreventedPerYear =
    bottlesPerWeek * 52 +
    bagsPerWeek * 52 +
    coffeeCupsPerWeek * 52 +
    liquidSoapPerMonth * 12;

  const estimatedSavingsIDR =
    bottlesPerWeek * 52 * 4500 +
    bagsPerWeek * 52 * 500 +
    coffeeCupsPerWeek * 52 * 3000 +
    liquidSoapPerMonth * 12 * 14000;

  // ~6 kg CO2e per kg of virgin plastic lifecycle
  const co2SavedKg = plasticKgPerYear * 5.8;

  return (
    <section id="edukasi" className="border-b border-[#15221B]/10 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#4C5B52] mb-3">
            Edukasi Keberlanjutan · Prinsip 5R & Jejak Rumah Tangga
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#15221B]">
            Pahami pola sampah Anda sebelum mengganti peralatan.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4C5B52]">
            Hidup minim sampah bukan tentang kesempurnaan, melainkan urutan keputusan yang tepat.
            Pelajari lima pilar 5R dan hitung langsung potensi pengurangan plastik rumah tangga Anda.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 7 cols 5R Guide + 5 cols Waste Calculator */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive 5R Pillar Explorer */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#15221B]/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#15221B]/10">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#15221B]">
                  Panduan Praktis 5R
                </h3>
                <span className="text-xs text-[#4C5B52]">
                  Urutan prioritas dari hulu ke hilir
                </span>
              </div>

              {/* Interactive segmented tab selector */}
              <div
                role="tablist"
                aria-label="Lima pilar minim sampah"
                className="mt-6 flex flex-wrap gap-1.5 p-1 bg-[#EEF1EC] rounded-lg"
              >
                {FIVE_R_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`flex-1 min-w-[96px] px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                        isActive
                          ? 'bg-white text-[#15221B] shadow-xs'
                          : 'text-[#4C5B52] hover:text-[#15221B]'
                      }`}
                    >
                      <span className="font-mono text-xs mr-1.5 opacity-65">
                        {pillar.number}.
                      </span>
                      {pillar.title}
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Details */}
              <div className="mt-7 space-y-6">
                <div>
                  <div className="flex items-baseline gap-2.5 text-xs text-[#4C5B52] mb-1.5">
                    <span>Pilar {activePillar.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePillar.english}</span>
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-[#15221B]">
                    {activePillar.number}. {activePillar.title}
                  </h4>
                  <p className="mt-2.5 text-base leading-relaxed text-[#4C5B52]">
                    {activePillar.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#15221B]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#15221B] mb-1.5">
                      Langkah harian termudah
                    </p>
                    <p className="text-sm leading-relaxed text-[#4C5B52]">
                      {activePillar.dailyAction}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#15221B] mb-1.5">
                      Kebiasaan yang perlu dihindari
                    </p>
                    <p className="text-sm leading-relaxed text-[#4C5B52]">
                      {activePillar.commonMistake}
                    </p>
                  </div>
                </div>

                {/* Daily swaps table-like hairline list */}
                <div className="pt-5 border-t border-[#15221B]/10">
                  <p className="text-xs font-semibold text-[#15221B] mb-3">
                    Contoh pergantian nyata
                  </p>
                  <div className="divide-y divide-[#15221B]/10">
                    {activePillar.swaps.map((swap) => (
                      <div
                        key={swap.from}
                        className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm"
                      >
                        <span className="text-[#4C5B52] line-through decoration-[#15221B]/30">
                          {swap.from}
                        </span>
                        <span className="text-[#15221B] font-medium">
                          → {swap.to}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#15221B]/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#1B4332] font-medium">
                Dampak terukur: {activePillar.annualImpact}
              </p>
            </div>
          </div>

          {/* Interactive Household Waste Footprint Calculator */}
          <div className="lg:col-span-5 bg-[#EEF1EC] rounded-xl border border-[#15221B]/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#15221B]">
                Kalkulator Dampak Tahunan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5B52]">
                Geser atau atur kebiasaan kemasan sekali pakai Anda saat ini untuk melihat
                estimasi sampah dan biaya yang dapat dihemat selama setahun.
              </p>

              <div className="mt-6 space-y-5">
                <CalculatorStepper
                  label="Botol air kemasan / minggu"
                  value={bottlesPerWeek}
                  min={0}
                  max={30}
                  unit="botol"
                  onChange={setBottlesPerWeek}
                />
                <CalculatorStepper
                  label="Kantong plastik belanja / minggu"
                  value={bagsPerWeek}
                  min={0}
                  max={35}
                  unit="lembar"
                  onChange={setBagsPerWeek}
                />
                <CalculatorStepper
                  label="Gelas kopi sekali pakai / minggu"
                  value={coffeeCupsPerWeek}
                  min={0}
                  max={21}
                  unit="gelas"
                  onChange={setCoffeeCupsPerWeek}
                />
                <CalculatorStepper
                  label="Botol sabun & sampo cair / bulan"
                  value={liquidSoapPerMonth}
                  min={0}
                  max={10}
                  unit="botol"
                  onChange={setLiquidSoapPerMonth}
                />
              </div>
            </div>

            {/* Live Tabular Outputs */}
            <div className="mt-8 pt-6 border-t border-[#15221B]/15">
              <p className="text-xs font-medium text-[#4C5B52] mb-4">
                Potensi pengurangan dalam 12 bulan
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#15221B]">
                    {plasticKgPerYear.toFixed(1)} kg
                  </p>
                  <p className="text-xs text-[#4C5B52] mt-0.5">
                    Sampah plastik dicegah
                  </p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#15221B]">
                    {itemsPreventedPerYear.toLocaleString('id-ID')}
                  </p>
                  <p className="text-xs text-[#4C5B52] mt-0.5">
                    Item sekali pakai dihindari
                  </p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-lg font-medium text-[#1B4332]">
                    {formatIDR(estimatedSavingsIDR)}
                  </p>
                  <p className="text-xs text-[#4C5B52] mt-0.5">
                    Estimasi hemat belanja/tahun
                  </p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-lg font-medium text-[#1B4332]">
                    {co2SavedKg.toFixed(1)} kg CO₂e
                  </p>
                  <p className="text-xs text-[#4C5B52] mt-0.5">
                    Emisi produksi ditekan
                  </p>
                </div>
              </div>

              <a
                href="#katalog"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Lihat Perlengkapan Pengganti</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Curated Sustainability Reading List (Editorial Cards, Zero Pills) */}
        <div className="mt-14 pt-12 border-t border-[#15221B]/10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#15221B]">
                Jurnal & Literasi Keberlanjutan
              </h3>
              <p className="mt-1.5 text-sm text-[#4C5B52]">
                Catatan berbasis data dari peneliti pangan, insinyur material, dan perajin lokal.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EDUCATION_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between bg-white rounded-xl border border-[#15221B]/10 p-6 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4C5B52] mb-3">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h4 className="font-display text-xl font-semibold leading-snug text-[#15221B]">
                    {article.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-[#4C5B52]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#15221B]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#4C5B52] truncate">
                    {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:text-[#133124] whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Baca Artikel</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CalculatorStepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (next: number) => void;
}

function CalculatorStepper({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: CalculatorStepperProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4">
        <label className="text-sm font-medium text-[#15221B]">{label}</label>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onChange(Math.max(min, value - 1))}
            disabled={value <= min}
            aria-label={`Kurangi ${label}`}
            className="w-8 h-8 inline-flex items-center justify-center rounded-md bg-white border border-[#15221B]/15 text-[#15221B] hover:bg-[#F7F8F5] disabled:opacity-40 transition-colors"
          >
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <span className="font-mono tabular-nums text-sm font-medium text-[#15221B] min-w-[70px] text-center">
            {value} {unit}
          </span>
          <button
            type="button"
            onClick={() => onChange(Math.min(max, value + 1))}
            disabled={value >= max}
            aria-label={`Tambah ${label}`}
            className="w-8 h-8 inline-flex items-center justify-center rounded-md bg-white border border-[#15221B]/15 text-[#15221B] hover:bg-[#F7F8F5] disabled:opacity-40 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="w-full accent-[#1B4332] cursor-pointer"
      />
    </div>
  );
}
