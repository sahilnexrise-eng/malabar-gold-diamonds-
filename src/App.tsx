/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Crown,
  Gem,
  Heart,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ServicesSection } from './components/ServicesSection';
import { StoreLocationSection } from './components/StoreLocationSection';
import { ProductModal } from './components/ProductModal';
import { AccountDrawer, BagDrawer, BagItem, SearchOverlay } from './components/Drawers';
import { AdminPanel } from './components/AdminPanel';
import { JewelleryImage } from './components/JewelleryImage';
import {
  AppointmentRecord,
  AppointmentStatus,
  BRIDAL_BANNER_IMAGE,
  CollectionFilter,
  DEFAULT_SERVICES,
  FEATURED_PRODUCTS,
  HERO_IMAGE,
  JEWELLERY_CATEGORIES,
  JewelleryProduct,
  STORE_INFO,
  ServiceItem,
  StoreInfo,
  TRUST_FEATURES,
  buildWhatsAppUrl,
  formatINR,
} from './data/jewelleryData';

import {
  DEFAULT_THEME,
  SiteThemeConfig,
  buildThemeCssVars,
} from './data/themeConfig';

const STORAGE_BAG_KEY = 'mgd_dhanbad_bag_v1';
const STORAGE_WISHLIST_KEY = 'mgd_dhanbad_wishlist_v1';
const STORAGE_PRODUCTS_KEY = 'mgd_dhanbad_products_v1';
const STORAGE_SERVICES_KEY = 'mgd_dhanbad_services_v1';
const STORAGE_STORE_KEY = 'mgd_dhanbad_store_v1';
const STORAGE_APPOINTMENTS_KEY = 'mgd_dhanbad_appointments_v1';
const STORAGE_THEME_KEY = 'mgd_dhanbad_theme_v1';

const FILTER_TABS: { id: CollectionFilter; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'gold', label: 'Gold' },
  { id: 'diamond', label: 'Diamonds' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bangles', label: 'Bangles' },
  { id: 'rings', label: 'Rings' },
  { id: 'mangalsutra', label: 'Mangalsutra' },
];

const TRUST_ICONS = {
  designs: Crown,
  craftsmanship: Award,
  collections: Gem,
  experience: ShieldCheck,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<'storefront' | 'admin'>('admin');
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<JewelleryProduct | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<'wishlist' | 'appointment'>('wishlist');
  const [accountInterest, setAccountInterest] = useState<string>('Bridal Jewellery Consultation');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [products, setProducts] = useState<JewelleryProduct[]>(() =>
    readStorage<JewelleryProduct[]>(STORAGE_PRODUCTS_KEY, FEATURED_PRODUCTS)
  );
  const [services, setServices] = useState<ServiceItem[]>(() =>
    readStorage<ServiceItem[]>(STORAGE_SERVICES_KEY, DEFAULT_SERVICES)
  );
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() =>
    readStorage<StoreInfo>(STORAGE_STORE_KEY, STORE_INFO)
  );
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    readStorage<AppointmentRecord[]>(STORAGE_APPOINTMENTS_KEY, [])
  );
  const [theme, setTheme] = useState<SiteThemeConfig>(() => {
    const saved = readStorage<Partial<SiteThemeConfig>>(STORAGE_THEME_KEY, {});
    return {
      ...DEFAULT_THEME,
      ...saved,
      sections: { ...DEFAULT_THEME.sections, ...(saved.sections || {}) },
      categoryImages: { ...DEFAULT_THEME.categoryImages, ...(saved.categoryImages || {}) },
    };
  });

  const [bagEntries, setBagEntries] = useState<{ id: string; quantity: number }[]>(() =>
    readStorage<{ id: string; quantity: number }[]>(STORAGE_BAG_KEY, [])
  );

  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_WISHLIST_KEY, [])
  );

  const bag: BagItem[] = useMemo(
    () =>
      bagEntries
        .map((entry) => {
          const product = products.find((p) => p.id === entry.id);
          return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((x): x is BagItem => x !== null),
    [bagEntries, products]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SERVICES_KEY, JSON.stringify(services));
    } catch {
      // ignore storage quota errors
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STORE_KEY, JSON.stringify(storeInfo));
    } catch {
      // ignore storage quota errors
    }
  }, [storeInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APPOINTMENTS_KEY, JSON.stringify(appointments));
    } catch {
      // ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify(theme));
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(bagEntries));
    } catch {
      // ignore storage quota errors
    }
  }, [bagEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  // Smooth scroll reveal observer on storefront view
  useEffect(() => {
    if (activeView !== 'storefront') return;
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [activeFilter, activeView, products.length, services.length]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return products;
    return products.filter(
      (p) => p.category === activeFilter || p.tags.includes(activeFilter)
    );
  }, [activeFilter, products]);

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  );

  const showToast = (msg: string) => setToastMessage(msg);

  const handleAddToBag = (product: JewelleryProduct) => {
    setBagEntries((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: product.id, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your selection`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagEntries((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromBag = (productId: string) => {
    setBagEntries((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleToggleWishlist = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (prod) {
        showToast(
          exists
            ? `Removed "${prod.name}" from wishlist`
            : `Saved "${prod.name}" to wishlist`
        );
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  // Admin CRUD handlers
  const handleSaveProduct = (product: JewelleryProduct, isNew: boolean) => {
    setProducts((prev) =>
      isNew ? [product, ...prev] : prev.map((p) => (p.id === product.id ? product : p))
    );
    showToast(isNew ? `Added "${product.name}"` : `Updated "${product.name}"`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setWishlist((prev) => prev.filter((id) => id !== productId));
    setBagEntries((prev) => prev.filter((entry) => entry.id !== productId));
    showToast('Removed jewellery piece from catalog');
  };

  const handleSaveService = (service: ServiceItem, isNew: boolean) => {
    setServices((prev) =>
      isNew ? [...prev, service] : prev.map((s) => (s.id === service.id ? service : s))
    );
    showToast(isNew ? `Added "${service.title}"` : `Updated "${service.title}"`);
  };

  const handleDeleteService = (serviceId: string) => {
    setServices((prev) => prev.filter((s) => s.id !== serviceId));
    showToast('Removed showroom service');
  };

  const handleSaveAppointment = (record: AppointmentRecord, isNew: boolean) => {
    setAppointments((prev) =>
      isNew ? [record, ...prev] : prev.map((a) => (a.id === record.id ? record : a))
    );
    showToast('Appointment saved to Admin Panel');
  };

  const handleUpdateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    showToast('Appointment removed');
  };

  const handleResetDefaults = () => {
    setProducts(FEATURED_PRODUCTS);
    setServices(DEFAULT_SERVICES);
    setStoreInfo(STORE_INFO);
    setAppointments([]);
    setTheme(DEFAULT_THEME);
    showToast('Restored default showroom catalog and theme');
  };

  const handleResetTheme = () => {
    setTheme(DEFAULT_THEME);
    showToast('Theme reset to default Royal Maroon & Champagne');
  };

  const navigateToCollections = (filter: CollectionFilter = 'all') => {
    setActiveFilter(filter);
    const section = document.getElementById('collections');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${storeInfo.businessName} (Saraidhela, Dhanbad), I would like assistance exploring your jewellery collections.`,
    storeInfo.whatsappDigits
  );

  if (activeView === 'admin') {
    return (
      <>
        <AdminPanel
          products={products}
          services={services}
          appointments={appointments}
          storeInfo={storeInfo}
          theme={theme}
          onChangeTheme={setTheme}
          onResetTheme={handleResetTheme}
          onExitToStorefront={() => {
            setActiveView('storefront');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onSaveService={handleSaveService}
          onDeleteService={handleDeleteService}
          onSaveAppointment={handleSaveAppointment}
          onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
          onDeleteAppointment={handleDeleteAppointment}
          onUpdateStoreInfo={(next) => {
            setStoreInfo(next);
            showToast('Storefront details updated');
          }}
          onResetDefaults={handleResetDefaults}
        />
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-[#28060D] text-[#FAF7F2] border border-[#C5A059]/60 shadow-xl text-[13px] font-medium whitespace-nowrap"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  const storefrontThemeVars = buildThemeCssVars(theme);

  return (
    <div
      className="storefront-root min-h-screen flex flex-col bg-white text-[#1C1513] overflow-x-clip"
      style={storefrontThemeVars}
      data-card-style={theme.cardStyle}
      data-button-style={theme.buttonStyle}
    >
      <Header
        storeInfo={storeInfo}
        customLogoUrl={theme.customLogoUrl}
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onSelectCategory={setActiveFilter}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => {
          setAccountTab('wishlist');
          setIsAccountOpen(true);
        }}
        onOpenBag={() => setIsBagOpen(true)}
        onExploreCollections={() => navigateToCollections('all')}
        onOpenAdmin={() => {
          setActiveView('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        {/* 1. HERO BANNER */}
        <section
          id="home"
          className="relative w-full min-h-[580px] lg:min-h-[680px] xl:min-h-[740px] flex items-center bg-[#28060D] overflow-hidden"
        >
          <img
            src={theme.heroImageUrl || HERO_IMAGE}
            alt="Indian bride wearing opulent 22K gold antique temple necklace set and traditional silk saree"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[76%_24%] lg:object-[72%_20%]"
          />
          <div aria-hidden="true" className="absolute inset-0 storefront-hero-scrim" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#28060D]/55 via-transparent to-[#28060D]/20"
          />

          <div className="relative z-10 mx-auto max-w-[1320px] w-full px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
            <div
              className={`max-w-[620px] ${
                theme.heroAlign === 'center' ? 'mx-auto text-center' : ''
              }`}
            >
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.18em] uppercase text-[#FAECC6]">
                {theme.heroEyebrow}
              </p>

              <h1 className="mt-4 font-display font-semibold leading-[1.03] text-[#F6E2A8]">
                {theme.heroHeading}
              </h1>

              <p className="mt-5 font-display text-2xl sm:text-[28px] italic font-normal text-[#FAF7F2] leading-[1.28]">
                {theme.heroSubheading}
              </p>

              <p
                className={`mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#FAF7F2]/85 max-w-[500px] ${
                  theme.heroAlign === 'center' ? 'mx-auto' : ''
                }`}
              >
                {theme.heroDescription}
              </p>

              <div
                className={`mt-9 flex flex-wrap items-center gap-4 ${
                  theme.heroAlign === 'center' ? 'justify-center' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => navigateToCollections('all')}
                  className="site-btn site-btn-primary px-7 py-3.5 bg-[#D8B464] text-[#28060D] hover:bg-[#F6E2A8] text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap"
                >
                  {theme.heroPrimaryBtn}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="site-btn px-7 py-3.5 border border-[#FAECC6]/70 text-[#FAF7F2] hover:bg-[#FAF7F2]/10 text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap"
                >
                  {theme.heroSecondaryBtn}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BRAND HERITAGE / ABOUT BAND */}
        {theme.sections.about && (
        <section id="about" className="py-16 lg:py-22 bg-[#FAF7F2] border-b border-[#EBE3D5]">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10 text-center reveal">
            <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#B8913D]">
              Heritage &amp; Artistry
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[42px] font-semibold text-[#3B0A14] leading-[1.15]">
              Crafted for Generations of Grace
            </h2>
            <div className="mx-auto mt-5 h-px w-20 gold-divider" />
            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.8] text-[#4A3F3A] max-w-[720px] mx-auto">
              Welcome to {storeInfo.businessName} in Saraidhela, Dhanbad. Every necklace, bangle,
              earring, and solitaire is thoughtfully created to honour Indian tradition while
              bringing refined contemporary poise to your most treasured occasions.
            </p>

            <div className="mt-10 pt-8 border-t border-[#E2D6C5] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
              <div>
                <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#3B0A14]">
                  BIS 916 Hallmarked
                </p>
                <p className="mt-1 text-[13px] text-[#6B5D56]">Verified 22K gold purity</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#3B0A14]">
                  Certified Natural Diamonds
                </p>
                <p className="mt-1 text-[13px] text-[#6B5D56]">
                  Independently graded brilliance
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#3B0A14]">
                  Personal Bridal Styling
                </p>
                <p className="mt-1 text-[13px] text-[#6B5D56]">
                  Private consultations in Dhanbad
                </p>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* 3. SHOP BY CATEGORY */}
        {theme.sections.categories && (
        <section id="categories" className="py-20 lg:py-28 bg-white">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="text-center max-w-2xl mx-auto reveal">
              <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#B8913D]">
                Curated Worlds
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-[48px] font-semibold text-[#3B0A14] leading-[1.1]">
                Shop by Category
              </h2>
              <div className="mx-auto mt-5 h-px w-16 bg-[#D8B464]" />
            </div>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-7">
              {JEWELLERY_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => navigateToCollections(category.id)}
                  className="group text-left flex flex-col focus-visible:outline-[#C5A059] reveal"
                >
                  <div className="site-media relative w-full aspect-[4/3] overflow-hidden bg-[#F4EFE6] border border-[#EFE7DA] group-hover:border-[#C5A059] transition-colors duration-300">
                    <JewelleryImage
                      src={theme.categoryImages[category.id] || category.image}
                      alt={category.name}
                      fallbackTitle={category.name}
                      containerClassName="w-full h-full"
                      className={category.imageClass}
                    />
                  </div>
                  <div className="pt-4 pb-1 flex flex-col">
                    <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#B8913D]">
                      {category.countLabel}
                    </p>
                    <h3 className="mt-1 font-display text-[22px] sm:text-[24px] font-semibold text-[#3B0A14] group-hover:text-[#B8913D] transition-colors leading-tight">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#6B5D56] leading-snug">
                      {category.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* 4. FEATURED COLLECTIONS */}
        {theme.sections.collections && (
        <section id="collections" className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#EBE3D5]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="text-center max-w-2xl mx-auto reveal">
              <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#B8913D]">
                Signature Designs
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-[48px] font-semibold text-[#3B0A14] leading-[1.1]">
                Our Exclusive Collections
              </h2>
              <div className="mx-auto mt-5 h-px w-16 bg-[#D8B464]" />
            </div>

            <div
              role="tablist"
              aria-label="Filter jewellery collections"
              className="mt-10 flex items-center justify-start sm:justify-center gap-5 sm:gap-7 overflow-x-auto pb-3 border-b border-[#E2D6C5]"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative pb-2.5 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#3B0A14] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-[13px] after:h-[2px] after:bg-[#3B0A14]'
                        : 'text-[#6B5D56] hover:text-[#3B0A14]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {filteredProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="site-card group bg-white border border-[#EAE0D2] flex flex-col transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(59,10,20,0.08)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="w-full h-full block text-left"
                        aria-label={`View details for ${product.name}`}
                      >
                        <JewelleryImage
                          src={product.image}
                          alt={product.name}
                          fallbackTitle={product.name}
                          containerClassName="w-full h-full"
                          className={`${product.imageClass} group-hover:scale-105`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleWishlist(product.id)}
                        className={`absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center bg-white/92 backdrop-blur-xs transition-colors ${
                          isWishlisted
                            ? 'text-[#3B0A14]'
                            : 'text-[#6B5D56] hover:text-[#3B0A14]'
                        }`}
                        aria-label={
                          isWishlisted
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                      >
                        <Heart
                          className="w-[17px] h-[17px]"
                          strokeWidth={1.65}
                          fill={isWishlisted ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[12px] text-[#B8913D] font-medium">
                          <span>{product.collection}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.purity}</span>
                        </div>

                        <h3 className="mt-2 font-display text-[25px] font-semibold text-[#3B0A14] leading-[1.18]">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="text-left hover:text-[#B8913D] transition-colors"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5C4E49] line-clamp-2">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#F0E8DC] flex flex-col gap-3.5">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-[17px] font-semibold text-[#1C1513] tabular-nums">
                            {formatINR(product.price)}
                          </span>
                          <span className="text-[12px] text-[#7B6B64] tabular-nums">
                            {product.weight}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="flex-1 py-2.5 px-4 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[12px] font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap"
                          >
                            Explore Collection
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddToBag(product)}
                            className="w-10 h-10 shrink-0 flex items-center justify-center border border-[#C5A059] text-[#3B0A14] hover:bg-[#FAF7F2] transition-colors"
                            aria-label={`Add ${product.name} to bag`}
                          >
                            <ShoppingBag className="w-4 h-4" strokeWidth={1.65} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        )}

        {/* 5. WHY CHOOSE US — THE BEAUTY OF TRUST */}
        {theme.sections.trust && (
        <section id="trust" className="py-20 lg:py-26 bg-white border-t border-[#EBE3D5]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="text-center max-w-2xl mx-auto reveal">
              <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#B8913D]">
                Our Promise
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-[48px] font-semibold text-[#3B0A14] leading-[1.1]">
                The Beauty of Trust
              </h2>
              <div className="mx-auto mt-5 h-px w-16 bg-[#D8B464]" />
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {TRUST_FEATURES.map((feature, index) => {
                const Icon = TRUST_ICONS[feature.id as keyof typeof TRUST_ICONS];
                return (
                  <div
                    key={feature.id}
                    className="flex flex-col items-center text-center px-3 reveal"
                  >
                    <div className="w-14 h-14 flex items-center justify-center border border-[#C5A059]/60 bg-[#FAF7F2] text-[#3B0A14]">
                      <Icon className="w-6 h-6 text-[#CCA44F]" strokeWidth={1.4} />
                    </div>
                    <p className="mt-5 text-[11px] font-medium tracking-[0.14em] text-[#B8913D] tabular-nums">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 font-display text-[24px] font-semibold text-[#3B0A14] leading-snug">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#5C4E49]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        )}

        {/* 6. OUR SERVICES */}
        {theme.sections.services && (
          <ServicesSection
            services={services}
            storeInfo={storeInfo}
            onBookService={(serviceOption) => {
              setAccountInterest(serviceOption);
              setAccountTab('appointment');
              setIsAccountOpen(true);
            }}
          />
        )}

        {/* 7. BRIDAL JEWELLERY BANNER */}
        {theme.sections.bridal && (
        <section
          id="bridal"
          className="relative w-full min-h-[500px] lg:min-h-[560px] flex items-center bg-[#28060D] overflow-hidden"
        >
          <img
            src={theme.bridalImageUrl || BRIDAL_BANNER_IMAGE}
            alt="Royal Indian bridal gold and polki kundan necklace trousseau set on deep maroon velvet"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[76%_45%]"
          />
          <div aria-hidden="true" className="absolute inset-0 storefront-hero-scrim" />

          <div className="relative z-10 mx-auto max-w-[1320px] w-full px-5 sm:px-8 lg:px-10 py-20">
            <div className="max-w-[540px] reveal">
              <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#FAECC6]">
                {theme.bridalEyebrow}
              </p>
              <h2 className="mt-3 font-display text-[40px] sm:text-[52px] lg:text-[58px] font-semibold leading-[1.06] text-[#F6E2A8]">
                {theme.bridalHeading}
              </h2>
              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#FAF7F2]/88">
                {theme.bridalDescription}
              </p>

              <button
                type="button"
                onClick={() => navigateToCollections('bridal')}
                className="site-btn site-btn-primary mt-8 inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D8B464] text-[#28060D] hover:bg-[#F6E2A8] text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap"
              >
                <span>{theme.bridalBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
        )}

        {/* 8. STORE LOCATION SECTION */}
        {theme.sections.location && (
          <StoreLocationSection
            storeInfo={storeInfo}
            onBookAppointment={() => {
              setAccountInterest('Bridal Jewellery Consultation');
              setAccountTab('appointment');
              setIsAccountOpen(true);
            }}
          />
        )}
      </main>

      <Footer
        storeInfo={storeInfo}
        customLogoUrl={theme.customLogoUrl}
        onSelectCategory={setActiveFilter}
        onOpenAdmin={() => {
          setActiveView('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="hidden sm:flex fixed bottom-6 right-6 z-30 w-13 h-13 rounded-full bg-[#3B0A14] border border-[#C5A059] text-[#FAECC6] shadow-[0_8px_24px_rgba(40,6,13,0.35)] items-center justify-center hover:bg-[#4A0E1B] hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="w-6 h-6" strokeWidth={1.7} />
      </a>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-[#28060D] text-[#FAF7F2] border border-[#C5A059]/60 shadow-xl text-[13px] font-medium whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        storeInfo={storeInfo}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        products={products}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bag}
        storeInfo={storeInfo}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromBag}
        onClear={() => setBagEntries([])}
      />

      <AccountDrawer
        isOpen={isAccountOpen}
        products={products}
        services={services}
        storeInfo={storeInfo}
        wishlistIds={wishlist}
        initialTab={accountTab}
        initialInterest={accountInterest}
        onClose={() => setIsAccountOpen(false)}
        onSelectProduct={setSelectedProduct}
        onToggleWishlist={handleToggleWishlist}
        onCreateAppointment={(record) => handleSaveAppointment(record, true)}
        onOpenAdmin={() => {
          setActiveView('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
