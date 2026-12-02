import { useEffect, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatIDR, type Product, type ProductVariant } from '../data/content';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, nextQty: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = 'transfer' | 'qris' | 'cod';

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
  totalAmount: number;
  plasticSavedKg: number;
  itemCount: number;
}

const FREE_SHIPPING_THRESHOLD = 250000;
const FLAT_SHIPPING_FEE = 18000;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price + item.variant.priceDelta) * item.quantity,
    0
  );
  const totalPlasticSaved = items.reduce(
    (sum, item) => sum + item.product.plasticSavedKgPerYear * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : FLAT_SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Mohon isi nama penerima lengkap.');
      return;
    }
    if (!/^[0-9+\-\s]{9,15}$/.test(phone.trim())) {
      setFormError('Mohon masukkan nomor WhatsApp aktif (9–15 digit).');
      return;
    }
    if (address.trim().length < 10) {
      setFormError('Mohon lengkapi alamat pengiriman beserta kecamatan/kota.');
      return;
    }
    if (!/^[0-9]{5}$/.test(postalCode.trim())) {
      setFormError('Kode pos harus terdiri dari 5 digit angka.');
      return;
    }

    const orderNum = `NB-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      totalAmount: grandTotal,
      plasticSavedKg: totalPlasticSaved,
      itemCount: totalCount,
    });
    setFormError('');
    onClearCart();
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setReceipt(null);
      setCustomerName('');
      setPhone('');
      setAddress('');
      setPostalCode('');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#15221B]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang belanja Niskala Bumi"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md bg-[#F7F8F5] h-full flex flex-col border-l border-[#15221B]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#15221B]/10 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-[#15221B]">
            {step === 'cart' && `Keranjang (${totalCount})`}
            {step === 'checkout' && 'Konfirmasi Pengiriman'}
            {step === 'confirmed' && 'Pesanan Dikonfirmasi'}
          </h2>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Tutup keranjang"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#15221B] hover:bg-[#EEF1EC] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && receipt ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-white border border-[#15221B]/10 space-y-3">
                <div className="flex items-center gap-2 text-[#1B4332] font-semibold text-sm">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pesanan #{receipt.orderNumber} Dikonfirmasi</span>
                </div>
                <p className="text-sm leading-relaxed text-[#4C5B52]">
                  Pesanan Anda sedang disiapkan menggunakan kotak kardus daur ulang dan lakban
                  kertas bebas plastik. Detail pembayaran dan resi dikirim ke WhatsApp{' '}
                  <strong className="text-[#15221B]">{receipt.phone}</strong>.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#EEF1EC] space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#4C5B52]">Penerima</span>
                  <span className="font-medium text-[#15221B] text-right">
                    {receipt.customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#4C5B52]">Alamat</span>
                  <span className="font-medium text-[#15221B] text-right max-w-[220px]">
                    {receipt.address}, {receipt.postalCode}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#4C5B52]">Metode Pembayaran</span>
                  <span className="font-medium text-[#15221B]">
                    {receipt.paymentMethod === 'cod'
                      ? 'Bayar di Tempat (COD)'
                      : receipt.paymentMethod === 'qris'
                        ? 'QRIS'
                        : 'Transfer Bank'}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-[#15221B]/10 flex justify-between gap-4">
                  <span className="font-semibold text-[#15221B]">
                    Total ({receipt.itemCount} item)
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#15221B]">
                    {formatIDR(receipt.totalAmount)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#1B4332] leading-relaxed">
                Estimasi dampak pesanan ini: mencegah ±{receipt.plasticSavedKg.toFixed(1)} kg
                sampah plastik sekali pakai selama satu tahun ke depan.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag
                className="w-10 h-10 text-[#4C5B52]/50 mb-4"
                aria-hidden="true"
              />
              <p className="font-display text-lg font-semibold text-[#15221B]">
                Keranjang Anda masih kosong
              </p>
              <p className="mt-2 text-sm text-[#4C5B52] max-w-xs">
                Pilih perlengkapan guna ulang dari katalog untuk memulai kebiasaan minim sampah.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors"
              >
                Lihat Katalog Produk
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free shipping threshold indicator */}
              <div className="p-4 rounded-lg bg-white border border-[#15221B]/10">
                <p className="text-xs text-[#15221B]">
                  {isFreeShipping ? (
                    <span className="font-medium text-[#1B4332]">
                      Pesanan Anda memenuhi syarat gratis ongkos kirim Jawa & Bali.
                    </span>
                  ) : (
                    <>
                      Tambah{' '}
                      <strong className="font-mono tabular-nums font-medium">
                        {formatIDR(remainingForFreeShipping)}
                      </strong>{' '}
                      lagi untuk gratis ongkos kirim bebas plastik.
                    </>
                  )}
                </p>
                <div className="mt-2.5 h-1.5 w-full bg-[#EEF1EC] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1B4332] transition-all duration-200"
                    style={{
                      width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#15221B]/10 bg-white rounded-xl border border-[#15221B]/10 px-4">
                {items.map((item) => {
                  const unitPrice = item.product.price + item.variant.priceDelta;
                  const thumb = item.product.image || item.product.mosaicImages?.[0];
                  return (
                    <li key={item.key} className="py-4 flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EEF1EC] shrink-0">
                        <ResilientImage
                          src={thumb}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#15221B] leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Hapus ${item.product.name}`}
                            className="p-1 text-[#4C5B52] hover:text-[#991B1B] transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="text-xs text-[#4C5B52] mt-0.5">
                          {item.variant.label}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#15221B]/15 rounded-md bg-[#F7F8F5]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                              aria-label="Kurangi jumlah item"
                              className="w-7 h-7 inline-flex items-center justify-center text-[#15221B]"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="font-mono tabular-nums text-xs w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                              aria-label="Tambah jumlah item"
                              className="w-7 h-7 inline-flex items-center justify-center text-[#15221B]"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="font-mono tabular-nums text-sm font-medium text-[#15221B]">
                            {formatIDR(unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="co-name"
                  className="block text-xs font-semibold text-[#15221B] mb-1.5"
                >
                  Nama Penerima
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama lengkap penerima"
                  required
                  className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#15221B]/15 text-sm text-[#15221B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="block text-xs font-semibold text-[#15221B] mb-1.5"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  required
                  className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#15221B]/15 text-sm text-[#15221B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-address"
                  className="block text-xs font-semibold text-[#15221B] mb-1.5"
                >
                  Alamat Lengkap
                </label>
                <textarea
                  id="co-address"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nama jalan, nomor rumah, kecamatan, kota"
                  required
                  className="w-full p-3.5 rounded-lg bg-white border border-[#15221B]/15 text-sm text-[#15221B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-postal"
                  className="block text-xs font-semibold text-[#15221B] mb-1.5"
                >
                  Kode Pos
                </label>
                <input
                  id="co-postal"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="40115"
                  required
                  className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#15221B]/15 text-sm font-mono text-[#15221B] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <fieldset className="pt-2 space-y-2">
                <legend className="text-xs font-semibold text-[#15221B] mb-1">
                  Metode Pembayaran
                </legend>
                {(
                  [
                    { id: 'qris', label: 'QRIS (Instan, bebas biaya admin)' },
                    { id: 'transfer', label: 'Transfer Bank (BCA / Mandiri / BRI)' },
                    { id: 'cod', label: 'Bayar di Tempat (COD — Jawa & Bali)' },
                  ] as const
                ).map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer text-sm ${
                      paymentMethod === option.id
                        ? 'bg-[#EEF1EC] border-[#1B4332] text-[#15221B] font-medium'
                        : 'bg-white border-[#15221B]/15 text-[#4C5B52]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === option.id}
                      onChange={() => setPaymentMethod(option.id)}
                      className="accent-[#1B4332]"
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </fieldset>

              {formError && (
                <p role="alert" className="text-sm text-[#991B1B] font-medium">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {step === 'confirmed' ? (
          <div className="p-6 bg-white border-t border-[#15221B]/10">
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full h-11 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors"
            >
              Kembali ke Beranda
            </button>
          </div>
        ) : items.length > 0 ? (
          <div className="p-6 bg-white border-t border-[#15221B]/10 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#4C5B52]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#15221B]">
                  {formatIDR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#4C5B52]">
                <span>Pengiriman bebas plastik</span>
                <span className="font-mono tabular-nums text-[#15221B]">
                  {isFreeShipping ? 'Gratis' : formatIDR(shippingFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#15221B]/10 flex justify-between font-semibold text-[#15221B]">
                <span>Total</span>
                <span className="font-mono tabular-nums text-base">
                  {formatIDR(grandTotal)}
                </span>
              </div>
              <p className="text-xs text-[#1B4332]">
                Dampak keranjang ini: ±{totalPlasticSaved.toFixed(1)} kg plastik dicegah/tahun.
              </p>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-11 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors whitespace-nowrap"
              >
                Lanjut ke Pengiriman
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFormError('');
                    setStep('cart');
                  }}
                  className="px-4 h-11 rounded-lg border border-[#15221B]/15 text-sm font-medium text-[#15221B] hover:bg-[#EEF1EC] transition-colors whitespace-nowrap"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 h-11 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors whitespace-nowrap"
                >
                  Konfirmasi Pesanan
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
