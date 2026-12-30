import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Menu, Phone, Search, ShoppingBag, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CollectionFilter, StoreInfo } from '../data/jewelleryData';

interface HeaderProps {
  storeInfo: StoreInfo;
  customLogoUrl?: string;
  bagCount: number;
  wishlistCount: number;
  onSelectCategory: (filter: CollectionFilter) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenBag: () => void;
  onExploreCollections: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  storeInfo,
  customLogoUrl,
  bagCount,
  wishlistCount,
  onSelectCategory,
  onOpenSearch,
  onOpenAccount,
  onOpenBag,
  onExploreCollections,
  onOpenAdmin,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string, category?: CollectionFilter) => {
    setMobileOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinkClass =
    'relative text-[13px] font-medium tracking-[0.04em] text-[#FAF7F2]/90 hover:text-[#FAECC6] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#EED28C] hover:after:w-full after:transition-all after:duration-200';

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-[#2E070F]/97 backdrop-blur-md border-[#C5A059]/30 shadow-[0_6px_28px_rgba(24,4,8,0.28)]'
          : 'bg-[#3B0A14] border-[#C5A059]/20'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-10 h-16 lg:h-[76px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="shrink-0 focus-visible:outline-[#EED28C]"
          aria-label="Malabar Gold & Diamonds Home"
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="light" customLogoUrl={customLogoUrl} />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandLogo variant="light" compact customLogoUrl={customLogoUrl} />
          </span>
        </a>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className={navLinkClass}
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('about');
            }}
            className={navLinkClass}
          >
            About<span className="hidden xl:inline"> Us</span>
          </a>
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('collections', 'gold');
            }}
            className={navLinkClass}
          >
            Gold<span className="hidden 2xl:inline"> Jewellery</span>
          </a>
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('collections', 'diamond');
            }}
            className={navLinkClass}
          >
            Diamond<span className="hidden 2xl:inline"> Jewellery</span>
          </a>
          <a
            href="#bridal"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('bridal', 'bridal');
            }}
            className={navLinkClass}
          >
            Bridal<span className="hidden 2xl:inline"> Collection</span>
          </a>
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('collections', 'all');
            }}
            className={navLinkClass}
          >
            Collections
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('services');
            }}
            className={navLinkClass}
          >
            Services
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className={navLinkClass}
          >
            Contact<span className="hidden xl:inline"> Us</span>
          </a>
        </nav>

        {/* Right: Utility Icons + Explore Collection CTA */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-10 h-10 flex items-center justify-center text-[#FAF7F2]/90 hover:text-[#FAECC6] transition-colors rounded-sm"
            aria-label="Search jewellery catalog"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.65} />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="relative w-10 h-10 flex items-center justify-center text-[#FAF7F2]/90 hover:text-[#FAECC6] transition-colors rounded-sm"
            aria-label="Account, wishlist and showroom appointment"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.65} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[15px] h-[15px] px-0.5 flex items-center justify-center rounded-full bg-[#EED28C] text-[#28060D] text-[9px] font-bold tabular-nums leading-none">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="relative w-10 h-10 flex items-center justify-center text-[#FAF7F2]/90 hover:text-[#FAECC6] transition-colors rounded-sm"
            aria-label={`Shopping bag with ${bagCount} items`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.65} />
            {bagCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[15px] h-[15px] px-0.5 flex items-center justify-center rounded-full bg-[#EED28C] text-[#28060D] text-[9px] font-bold tabular-nums leading-none">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="w-10 h-10 flex items-center justify-center text-[#FAECC6]/90 hover:text-[#F6E2A8] transition-colors rounded-sm"
            aria-label="Open Admin Panel"
            title="Admin Panel"
          >
            <LayoutDashboard className="w-[18px] h-[18px]" strokeWidth={1.65} />
          </button>

          <button
            type="button"
            onClick={onExploreCollections}
            className="hidden sm:inline-flex items-center justify-center ml-1.5 px-4 xl:px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] bg-[#D8B464] text-[#28060D] hover:bg-[#F6E2A8] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Explore Collection
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-[#FAF7F2] hover:text-[#FAECC6] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#2E070F] border-t border-[#C5A059]/25 px-5 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#FAF7F2]/10">
            {[
              { label: 'Home', id: 'home' },
              { label: 'About Us', id: 'about' },
              { label: 'Gold Jewellery', id: 'collections', category: 'gold' as CollectionFilter },
              {
                label: 'Diamond Jewellery',
                id: 'collections',
                category: 'diamond' as CollectionFilter,
              },
              {
                label: 'Bridal Collection',
                id: 'bridal',
                category: 'bridal' as CollectionFilter,
              },
              { label: 'Collections', id: 'collections', category: 'all' as CollectionFilter },
              { label: 'Services', id: 'services' },
              { label: 'Contact Us', id: 'contact' },
            ].map((item) => (
              <a
                key={item.label}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id, item.category);
                }}
                className="py-3.5 text-[15px] font-medium text-[#FAF7F2]/95 hover:text-[#FAECC6] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onExploreCollections();
              }}
              className="w-full py-3 text-[13px] font-semibold tracking-[0.06em] bg-[#D8B464] text-[#28060D] hover:bg-[#F6E2A8] transition-colors"
            >
              Explore Collection
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-3 text-[13px] font-medium text-[#FAECC6] border border-[#C5A059]/45 flex items-center justify-center gap-2 hover:bg-[#D8B464]/10 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Panel</span>
            </button>
            <a
              href={storeInfo.phoneHref}
              className="w-full py-3 text-[13px] font-medium text-[#FAECC6] border border-[#C5A059]/45 flex items-center justify-center gap-2 hover:bg-[#D8B464]/10 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {storeInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
