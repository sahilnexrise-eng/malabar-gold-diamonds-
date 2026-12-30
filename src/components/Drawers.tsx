import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  AppointmentRecord,
  JewelleryProduct,
  ServiceItem,
  StoreInfo,
  buildWhatsAppUrl,
  formatINR,
} from '../data/jewelleryData';
import { JewelleryImage } from './JewelleryImage';

export interface BagItem {
  product: JewelleryProduct;
  quantity: number;
}

/* ---------------- SEARCH OVERLAY ---------------- */
interface SearchOverlayProps {
  isOpen: boolean;
  products: JewelleryProduct[];
  onClose: () => void;
  onSelectProduct: (product: JewelleryProduct) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  products,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.purity.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A050A]/65 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search jewellery catalog"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white shadow-2xl overflow-hidden max-h-[78vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-[#EBE3D5] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#B8913D] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gold harams, diamond collars, jhumkas, solitaire rings..."
            className="w-full text-[15px] text-[#1C1513] placeholder:text-[#8E8079] focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[12px] font-medium text-[#B8913D] hover:text-[#3B0A14] whitespace-nowrap shrink-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#3B0A14] hover:bg-[#FAF7F2] transition-colors shrink-0"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto">
          <p className="text-[12px] font-medium text-[#7B6B64] mb-4">
            {query.trim()
              ? `${results.length} matching ${results.length === 1 ? 'creation' : 'creations'}`
              : 'Popular creations'}
          </p>

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-2xl text-[#3B0A14]">No matching pieces found</p>
              <p className="mt-2 text-[14px] text-[#6B5D56]">
                Try searching for &ldquo;gold&rdquo;, &ldquo;diamond&rdquo;, &ldquo;bridal&rdquo;,
                &ldquo;bangles&rdquo;, or &ldquo;mangalsutra&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(item);
                  }}
                  className="flex items-center gap-4 p-2.5 text-left hover:bg-[#FAF7F2] transition-colors border border-transparent hover:border-[#EBE3D5]"
                >
                  <JewelleryImage
                    src={item.image}
                    alt={item.name}
                    containerClassName="w-20 h-20 shrink-0"
                    className={item.imageClass}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium text-[#B8913D] truncate">
                      {item.collection}
                    </p>
                    <p className="font-display text-[19px] font-semibold text-[#3B0A14] leading-tight truncate">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-[#1C1513] tabular-nums">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- SHOPPING BAG DRAWER ---------------- */
interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  storeInfo: StoreInfo;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  items,
  storeInfo,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const summaryLines = items
    .map(
      (i) =>
        `• ${i.product.name} (${i.product.sku}) × ${i.quantity} — ${formatINR(
          i.product.price * i.quantity
        )}`
    )
    .join('\n');

  const whatsappCheckoutUrl = buildWhatsAppUrl(
    `Hello ${storeInfo.businessName} (Saraidhela, Dhanbad),\nI would like to reserve / enquire about the following selection:\n${summaryLines}\n\nEstimated Total: ${formatINR(subtotal)}\nPlease assist me with live rates and showroom viewing.`,
    storeInfo.whatsappDigits
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A050A]/65 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EBE3D5] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">Your Selection</h2>
            <p className="text-[12px] text-[#7B6B64] tabular-nums">
              {totalCount} {totalCount === 1 ? 'piece' : 'pieces'} reserved for enquiry
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-[#3B0A14] hover:bg-[#FAF7F2] transition-colors"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="w-10 h-10 text-[#C5A059] mb-4" strokeWidth={1.3} />
            <p className="font-display text-2xl text-[#3B0A14]">Your bag is empty</p>
            <p className="mt-2 text-[14px] text-[#6B5D56] leading-relaxed">
              Add your favourite gold, diamond, or bridal pieces to build a personalised showroom enquiry.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-3 bg-[#3B0A14] text-[#FAF7F2] text-[13px] font-semibold tracking-[0.06em] hover:bg-[#4A0E1B] transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 divide-y divide-[#EBE3D5]">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-5 flex gap-4">
                  <JewelleryImage
                    src={product.image}
                    alt={product.name}
                    containerClassName="w-20 h-24 shrink-0"
                    className={product.imageClass}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-[19px] font-semibold text-[#3B0A14] leading-tight">
                          {product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="p-1 text-[#8E8079] hover:text-[#3B0A14] transition-colors"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#7B6B64] mt-0.5">
                        {product.purity} · {product.weight}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#DDD1C0]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#3B0A14] hover:bg-[#FAF7F2] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#3B0A14] hover:bg-[#FAF7F2] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[14px] font-semibold text-[#1C1513] tabular-nums">
                        {formatINR(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-6 border-t border-[#EBE3D5] bg-[#FAF7F2]">
              <div className="flex items-baseline justify-between">
                <span className="text-[14px] font-medium text-[#5C4E49]">Estimated Subtotal</span>
                <span className="font-display text-2xl font-semibold text-[#3B0A14] tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-[12px] text-[#7B6B64]">
                Final invoice confirmed at our Dhanbad showroom per live gold &amp; diamond rates.
              </p>

              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full py-3.5 px-5 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F6E2A8]" />
                <span>Send Enquiry on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClear}
                className="mt-3 w-full py-2 text-[12px] font-medium text-[#7B6B64] hover:text-[#3B0A14] transition-colors"
              >
                Clear Selection
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* ---------------- ACCOUNT / WISHLIST & APPOINTMENT DRAWER ---------------- */
interface AccountDrawerProps {
  isOpen: boolean;
  products: JewelleryProduct[];
  services: ServiceItem[];
  storeInfo: StoreInfo;
  wishlistIds: string[];
  initialTab?: 'wishlist' | 'appointment';
  initialInterest?: string;
  onClose: () => void;
  onSelectProduct: (product: JewelleryProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onCreateAppointment: (appointment: AppointmentRecord) => void;
  onOpenAdmin: () => void;
}

export const AccountDrawer: React.FC<AccountDrawerProps> = ({
  isOpen,
  products,
  services,
  storeInfo,
  wishlistIds,
  initialTab = 'wishlist',
  initialInterest = 'Bridal Jewellery Consultation',
  onClose,
  onSelectProduct,
  onToggleWishlist,
  onCreateAppointment,
  onOpenAdmin,
}) => {
  const [tab, setTab] = useState<'wishlist' | 'appointment'>(initialTab);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [interest, setInterest] = useState(initialInterest);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      if (initialInterest) {
        setInterest(initialInterest);
      }
      setSubmitted(false);
    }
  }, [isOpen, initialTab, initialInterest]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onCreateAppointment({
      id: `apt-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      preferredDate: preferredDate || 'Flexible',
      interest,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A050A]/65 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Account, wishlist and private showroom appointment"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EBE3D5] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">Client Concierge</h2>
            <p className="text-[12px] text-[#7B6B64]">Saraidhela Showroom · Dhanbad</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-[#3B0A14] hover:bg-[#FAF7F2] transition-colors"
            aria-label="Close concierge drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Underline Tabs */}
        <div className="px-6 border-b border-[#EBE3D5] flex gap-6">
          <button
            type="button"
            onClick={() => setTab('wishlist')}
            className={`py-3.5 text-[13px] font-semibold tracking-[0.04em] border-b-2 transition-colors whitespace-nowrap ${
              tab === 'wishlist'
                ? 'border-[#3B0A14] text-[#3B0A14]'
                : 'border-transparent text-[#7B6B64] hover:text-[#3B0A14]'
            }`}
          >
            Saved Wishlist ({wishlistProducts.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('appointment')}
            className={`py-3.5 text-[13px] font-semibold tracking-[0.04em] border-b-2 transition-colors whitespace-nowrap ${
              tab === 'appointment'
                ? 'border-[#3B0A14] text-[#3B0A14]'
                : 'border-transparent text-[#7B6B64] hover:text-[#3B0A14]'
            }`}
          >
            Book Store Visit
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'wishlist' ? (
            wishlistProducts.length === 0 ? (
              <div className="py-16 text-center">
                <Heart className="w-9 h-9 text-[#C5A059] mx-auto mb-3" strokeWidth={1.3} />
                <p className="font-display text-2xl text-[#3B0A14]">No saved pieces yet</p>
                <p className="mt-2 text-[14px] text-[#6B5D56]">
                  Tap the heart icon on any design to save it for your next visit to our Dhanbad showroom.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EBE3D5]">
                {wishlistProducts.map((item) => (
                  <div key={item.id} className="py-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(item);
                      }}
                      className="w-16 h-16 shrink-0"
                    >
                      <JewelleryImage
                        src={item.image}
                        alt={item.name}
                        containerClassName="w-16 h-16"
                        className={item.imageClass}
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(item);
                        }}
                        className="font-display text-[19px] font-semibold text-[#3B0A14] text-left truncate block w-full hover:text-[#B8913D] transition-colors"
                      >
                        {item.name}
                      </button>
                      <p className="text-[13px] text-[#5C4E49] tabular-nums">
                        {formatINR(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      className="p-2 text-[#8E8079] hover:text-[#3B0A14]"
                      aria-label={`Remove ${item.name} from wishlist`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : submitted ? (
            <div className="py-10">
              <div className="w-12 h-12 rounded-full bg-[#3B0A14] text-[#FAECC6] flex items-center justify-center mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-display text-3xl font-semibold text-[#3B0A14]">
                Request Prepared
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4A3F3A]">
                Thank you, <strong>{name}</strong>. Confirm your private consultation directly with
                our Saraidhela showroom team on WhatsApp or call {storeInfo.phoneDisplay}.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${storeInfo.businessName} (Dhanbad),\nI would like to book a private showroom visit:\n• Name: ${name}\n• Phone: ${phone}\n• Preferred Date: ${preferredDate || 'Flexible'}\n• Interest: ${interest}`,
                  storeInfo.whatsappDigits
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full py-3.5 px-5 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F6E2A8]" />
                <span>Confirm via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setPreferredDate('');
                }}
                className="mt-3 w-full py-2.5 text-[12px] font-medium text-[#7B6B64] hover:text-[#3B0A14]"
              >
                Modify Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-[14px] leading-relaxed text-[#5C4E49]">
                Enjoy unhurried bridal styling and diamond guidance with a dedicated showroom specialist.
              </p>

              <div>
                <label
                  htmlFor="visit-name"
                  className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="visit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="visit-phone"
                  className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="visit-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="visit-date"
                  className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                >
                  Preferred Visit Date
                </label>
                <div className="relative">
                  <input
                    id="visit-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="visit-interest"
                  className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                >
                  Collection of Interest
                </label>
                <select
                  id="visit-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.serviceOption}>
                      {s.serviceOption}
                    </option>
                  ))}
                  <option>22K Gold Jewellery &amp; Harams</option>
                  <option>Certified Diamond Jewellery</option>
                  <option>Solitaire Engagement Rings</option>
                  <option>Bangles &amp; Mangalsutra</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full py-3.5 px-5 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#F6E2A8]" />
                <span>Request Showroom Appointment</span>
              </button>
            </form>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-[#EBE3D5] bg-[#FAF7F2] flex items-center justify-between text-[12px]">
          <span className="text-[#7B6B64]">Showroom Staff?</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAdmin();
            }}
            className="font-semibold text-[#3B0A14] hover:text-[#B8913D] transition-colors"
          >
            Open Admin Panel
          </button>
        </div>
      </div>
    </div>
  );
};
