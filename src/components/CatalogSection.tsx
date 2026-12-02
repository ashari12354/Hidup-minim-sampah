import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  formatIDR,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Semua',
  'Dapur',
  'Perawatan Diri',
  'Perjalanan',
];

type SortOption = 'rekomendasi' | 'termurah' | 'termahal';

export function CatalogSection({
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('Semua');
  const [sortBy, setSortBy] = useState<SortOption>('rekomendasi');

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === 'Semua'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === selectedCategory);

    if (sortBy === 'termurah') {
      base.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'termahal') {
      base.sort((a, b) => b.price - a.price);
    }
    return base;
  }, [selectedCategory, sortBy]);

  return (
    <section id="katalog" className="border-b border-[#15221B]/10 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#4C5B52] mb-3">
              Katalog Produk Ramah Lingkungan · Bebas Kemasan Plastik
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#15221B]">
              Perlengkapan guna ulang untuk rutinitas harian.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4C5B52]">
              Setiap barang dirancang tahan lama, dapat dikompos atau didaur ulang di akhir masa
              pakainya, serta dikirim tanpa plastik bubble wrap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive Category Segmented Filter */}
            <div
              role="group"
              aria-label="Filter kategori produk"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF1EC] rounded-lg"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                      isActive
                        ? 'bg-white text-[#15221B] shadow-xs'
                        : 'text-[#4C5B52] hover:text-[#15221B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <label className="sr-only" htmlFor="catalog-sort">
              Urutkan produk
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 rounded-lg bg-white border border-[#15221B]/15 text-sm text-[#15221B] focus-visible:outline-2 focus-visible:outline-[#1B4332]"
            >
              <option value="rekomendasi">Urutkan: Rekomendasi</option>
              <option value="termurah">Harga Terendah</option>
              <option value="termahal">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Uniform 3-column Product Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white rounded-xl border border-[#15221B]/10 overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                {/* Consistent 4:3 Image Frame */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="block w-full aspect-[4/3] bg-[#EEF1EC] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B4332]"
                  aria-label={`Lihat detail ${product.name}`}
                >
                  {product.mosaicImages ? (
                    <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-0.5 bg-[#F7F8F5]">
                      {product.mosaicImages.map((img, idx) => (
                        <ResilientImage
                          key={img}
                          src={img}
                          alt={`${product.name} komponen ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ))}
                    </div>
                  ) : (
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel={product.name}
                    />
                  )}
                </button>

                {/* Identical Card Metadata Order (Zero Pill Badges) */}
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 text-xs text-[#4C5B52]">
                    <span>{product.category}</span>
                    {product.tag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#1B4332]">
                          {product.tag}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#15221B]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-[#1B4332] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4C5B52]">
                    {product.shortDesc}
                  </p>
                </div>
              </div>

              {/* Aligned Price & Action Baseline */}
              <div className="px-6 pb-6 pt-4 border-t border-[#15221B]/10 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono tabular-nums text-base font-medium text-[#15221B]">
                    {formatIDR(product.price)}
                  </p>
                  <p className="text-xs text-[#4C5B52] mt-0.5">
                    Cegah ±{product.plasticSavedKgPerYear.toFixed(1)} kg plastik/thn
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onQuickAdd(product)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  aria-label={`Tambah ${product.name} ke keranjang`}
                >
                  <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Transparent shipping & refill guarantee row */}
        <div className="mt-10 pt-6 border-t border-[#15221B]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#4C5B52]">
          <span>
            Gratis ongkos kirim seluruh Jawa & Bali untuk pembelian mulai{' '}
            <strong className="font-mono tabular-nums font-medium text-[#15221B]">
              Rp 250.000
            </strong>
            .
          </span>
          <span>Mendukung Transfer Bank, QRIS, dan Bayar di Tempat (COD).</span>
        </div>
      </div>
    </section>
  );
}
