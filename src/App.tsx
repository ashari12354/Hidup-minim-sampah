/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ArticleModal } from './components/ArticleModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CommunityPledgeSection } from './components/CommunityPledgeSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { N8nChatWidget } from './components/N8nChatWidget';
import { ProductDetailModal } from './components/ProductDetailModal';
import type { EducationArticle, Product, ProductVariant } from './data/content';

const CART_STORAGE_KEY = 'niskala_bumi_cart_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<EducationArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (
    product: Product,
    variant: ProductVariant,
    quantity = 1
  ) => {
    const key = `${product.id}__${variant.id}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { key, product, variant, quantity }];
    });
    setToastMessage(`${product.name} ditambahkan ke keranjang.`);
  };

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.variants[0], 1);
  };

  const handleUpdateQty = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#15221B]">
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <EducationSection onSelectArticle={setSelectedArticle} />
        <CatalogSection
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />
        <CommunityPledgeSection />
      </main>

      <Footer />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {/* Sustainability Article Reader */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* n8n Webhook Chat Assistant */}
      <N8nChatWidget />

      {/* Subtle Add-to-Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-3 px-4 py-3 rounded-lg bg-[#15221B] text-[#F7F8F5] text-sm shadow-lg"
        >
          <Check className="w-4 h-4 text-[#A7D7B8] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="ml-1 underline underline-offset-2 text-xs font-medium text-[#A7D7B8] hover:text-white whitespace-nowrap"
          >
            Lihat
          </button>
        </div>
      )}
    </div>
  );
}
