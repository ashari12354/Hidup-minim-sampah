import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatIDR, type Product, type ProductVariant } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0].id);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const unitPrice = product.price + activeVariant.priceDelta;

  const handleConfirmAdd = () => {
    onAddToCart(product, activeVariant, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#15221B]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F7F8F5] rounded-xl border border-[#15221B]/15 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/90 border border-[#15221B]/10 text-[#15221B] hover:bg-white transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Visual */}
          <div className="md:col-span-6 bg-[#EEF1EC] min-h-[260px] md:min-h-[460px]">
            {product.mosaicImages ? (
              <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-1 bg-[#F7F8F5]">
                {product.mosaicImages.map((img, idx) => (
                  <ResilientImage
                    key={img}
                    src={img}
                    alt={`${product.name} komponen ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                ))}
              </div>
            ) : (
              <ResilientImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                fallbackLabel={product.name}
              />
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#4C5B52]">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.origin}</span>
                </div>
                <h3
                  id="pdp-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#15221B] leading-tight pr-8"
                >
                  {product.name}
                </h3>
                <p className="mt-3 font-mono tabular-nums text-xl font-medium text-[#15221B]">
                  {formatIDR(unitPrice)}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#4C5B52]">
                {product.description}
              </p>

              {/* Variant Selection */}
              <div>
                <p className="text-xs font-semibold text-[#15221B] mb-2">
                  Pilih Varian
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#1B4332] text-[#F7F8F5] border-[#1B4332]'
                            : 'bg-[#F7F8F5] text-[#15221B] border-[#15221B]/15 hover:border-[#1B4332]'
                        }`}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Material & Lifecycle Transparency */}
              <div className="pt-4 border-t border-[#15221B]/10 space-y-2.5 text-xs leading-relaxed">
                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-4 font-semibold text-[#15221B]">
                    Material
                  </span>
                  <span className="col-span-8 text-[#4C5B52]">
                    {product.material}
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-4 font-semibold text-[#15221B]">
                    Akhir Masa Pakai
                  </span>
                  <span className="col-span-8 text-[#4C5B52]">
                    {product.endOfLife}
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <span className="col-span-4 font-semibold text-[#15221B]">
                    Estimasi Dampak
                  </span>
                  <span className="col-span-8 font-medium text-[#1B4332]">
                    Mencegah ±{(product.plasticSavedKgPerYear * quantity).toFixed(1)} kg
                    plastik sekali pakai per tahun
                  </span>
                </div>
              </div>
            </div>

            {/* Quantity & Primary Buy Action */}
            <div className="mt-6 pt-5 border-t border-[#15221B]/10 flex items-center gap-3">
              <div className="inline-flex items-center border border-[#15221B]/15 rounded-lg bg-[#F7F8F5]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Kurangi jumlah"
                  className="w-10 h-11 inline-flex items-center justify-center text-[#15221B] disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-mono tabular-nums text-sm font-medium w-8 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="w-10 h-11 inline-flex items-center justify-center text-[#15221B]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 h-11 px-5 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                Tambah · {formatIDR(unitPrice * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
