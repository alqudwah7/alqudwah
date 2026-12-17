import React, { useState } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { STORE_PRODUCTS, formatRupiah } from '../utils/catalog';
import { OptimizedImage } from '../components/OptimizedImage';

interface StorePageProps {
  onAddToCart: (productId: string, size: string) => void;
  onOpenCart: () => void;
}

export const StorePage: React.FC<StorePageProps> = ({ onAddToCart, onOpenCart }) => {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (productId: string, defaultSize: string) => {
    onAddToCart(productId, defaultSize);
    setAddedId(productId);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === productId ? null : curr));
    }, 1500);
  };

  return (
    <div className="relative">
      {/* Exact Sticky h-[60vh] Hero matching store.html */}
      <header className="sticky top-0 h-[60vh] w-full bg-white flex items-center overflow-hidden -z-0">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] bg-orange-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="absolute right-0 top-0 w-[55vw] h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[130vh] h-[130vh] bg-brand-light rounded-full translate-x-[35%]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-10 pt-16">
          <div className="inline-flex items-center gap-2 bg-orange-100/80 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full w-max mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
            </span>
            Store
          </div>

          <h1 className="text-4xl md:text-[54px] font-black text-black leading-[1.1] tracking-tight mb-4">
            Produk Unggulan <span className="text-brand-orange">Al-Qudwah</span>
          </h1>
          <p className="text-black font-normal text-[15px] md:text-base max-w-lg leading-[1.6]">
            Karya kami berharga, tapi harga tak selamanya karya.
          </p>
        </div>
      </header>

      <main className="relative z-10 w-full flex flex-col bg-transparent">
        {/* Brown Layered Curve Section */}
        <section className="bg-brand-dark layered-curve text-white pt-24 pb-20 md:pt-32 md:pb-24 px-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl md:text-[28px] font-bold mb-5 tracking-wide z-10 relative">
            Store
          </h2>
          <p className="text-base md:text-lg font-medium max-w-2xl text-white z-10 relative">
            Apa yang Kamu cari?
          </p>
        </section>

        {/* TShirt Catalog Grid matching store.html */}
        <section className="bg-[#f6f7f9] py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-2xl md:text-3xl font-black text-black mb-2">
                TShirt
              </h2>
              <p className="text-black text-xs md:text-sm text-center font-medium">
                Produk Kaos TShirt dari Al-Qudwah
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {STORE_PRODUCTS.map((product) => {
                const justAdded = addedId === product.id;
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <OptimizedImage
                          webpSrc={product.imageWebp}
                          fallbackSrc={product.imageFallback}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.badge && (
                          <span
                            className={`absolute top-2 left-2 ${
                              product.badge === 'Terlaris' ? 'bg-brand-dark' : 'bg-red-500'
                            } text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow`}
                          >
                            {product.badge}
                          </span>
                        )}
                      </div>

                      <div className="p-4">
                        <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                          {product.category}
                        </span>
                        <h3 className="font-bold text-sm text-gray-800 line-clamp-2 mt-1 mb-2 group-hover:text-brand-orange transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className="text-brand-orange font-black text-base md:text-lg">
                            {formatRupiah(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-gray-400 text-xs line-through">
                              {formatRupiah(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                          <div className="flex items-center gap-1 text-yellow-500">
                            <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                            <span className="font-bold text-gray-700">
                              {product.rating.toFixed(1)}
                            </span>
                          </div>
                          <span>{product.soldLabel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <button
                        type="button"
                        onClick={() => handleAdd(product.id, product.sizes[0] || 'L')}
                        className="w-full bg-brand-orange text-white py-2.5 rounded-xl text-xs font-bold hover:bg-orange-500 transition-colors shadow-sm flex items-center justify-center gap-2"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                        {justAdded ? 'Ditambahkan! Lihat Keranjang' : '+ Keranjang'}
                      </button>
                      {justAdded && (
                        <button
                          type="button"
                          onClick={onOpenCart}
                          className="mt-2 w-full text-center text-[11px] font-bold text-brand-orange hover:underline"
                        >
                          Buka Keranjang
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
