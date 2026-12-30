import React, { useEffect } from 'react';
import { Heart, MessageCircle, Phone, ShoppingBag, X } from 'lucide-react';
import {
  JewelleryProduct,
  StoreInfo,
  buildWhatsAppUrl,
  formatINR,
} from '../data/jewelleryData';
import { JewelleryImage } from './JewelleryImage';

interface ProductModalProps {
  product: JewelleryProduct | null;
  storeInfo: StoreInfo;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: JewelleryProduct) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  storeInfo,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${storeInfo.businessName} (Dhanbad),\nI would like to enquire about:\n• ${product.name} (${product.sku})\n• ${product.purity} · ${product.weight}\n• Listed estimate: ${formatINR(product.price)}\nPlease share availability and private viewing timings.`,
    storeInfo.whatsappDigits
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A050A]/72 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 text-[#3B0A14] hover:bg-[#3B0A14] hover:text-[#FAF7F2] transition-colors"
          aria-label="Close product preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image */}
        <div className="bg-[#F4EFE6] min-h-[260px] md:min-h-[480px]">
          <JewelleryImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            containerClassName="w-full h-full aspect-[4/3] md:aspect-auto"
            className={product.imageClass}
            loading="eager"
          />
        </div>

        {/* Right: Details */}
        <div className="p-6 sm:p-8 md:p-10 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] text-[#B8913D]">
              <span>{product.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{product.sku}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl sm:text-[34px] font-semibold leading-[1.12] text-[#3B0A14]"
            >
              {product.name}
            </h2>

            <p className="mt-4 text-2xl font-semibold text-[#1C1513] tabular-nums">
              {formatINR(product.price)}
            </p>
            <p className="mt-1 text-[12px] text-[#5C4E49]">
              Indicative showroom price inclusive of craftsmanship. Final value varies with live bullion rates.
            </p>

            <div className="my-6 h-px bg-[#EBE3D5]" />

            <p className="text-[15px] leading-[1.68] text-[#3D3330]">
              {product.description}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-y-4 gap-x-6 text-[13px] border-t border-b border-[#EBE3D5] py-4">
              <div>
                <dt className="text-[#7B6B64]">Purity &amp; Metal</dt>
                <dd className="mt-0.5 font-medium text-[#1C1513]">{product.purity}</dd>
              </div>
              <div>
                <dt className="text-[#7B6B64]">Weight / Carat</dt>
                <dd className="mt-0.5 font-medium text-[#1C1513] tabular-nums">{product.weight}</dd>
              </div>
              <div>
                <dt className="text-[#7B6B64]">Occasion</dt>
                <dd className="mt-0.5 font-medium text-[#1C1513]">{product.occasion}</dd>
              </div>
              <div>
                <dt className="text-[#7B6B64]">Showroom</dt>
                <dd className="mt-0.5 font-medium text-[#1C1513]">Saraidhela, Dhanbad</dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onAddToBag(product)}
                className="flex-1 py-3.5 px-5 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`w-12 h-12 shrink-0 flex items-center justify-center border transition-colors ${
                  isWishlisted
                    ? 'border-[#3B0A14] bg-[#3B0A14]/5 text-[#3B0A14]'
                    : 'border-[#D8CBB8] text-[#5C4E49] hover:border-[#3B0A14] hover:text-[#3B0A14]'
                }`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart
                  className="w-[18px] h-[18px]"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 border border-[#C5A059] text-[#3B0A14] hover:bg-[#FAF7F2] text-[13px] font-semibold tracking-[0.04em] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#B8913D]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={storeInfo.phoneHref}
                className="py-3 px-4 border border-[#EBE3D5] text-[#3B0A14] hover:bg-[#FAF7F2] text-[13px] font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#B8913D]" />
                <span>Call Showroom</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
