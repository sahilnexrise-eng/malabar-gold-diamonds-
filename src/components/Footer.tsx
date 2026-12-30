import React from 'react';
import { Instagram, Facebook, Youtube, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CollectionFilter, StoreInfo, buildWhatsAppUrl } from '../data/jewelleryData';

interface FooterProps {
  storeInfo: StoreInfo;
  customLogoUrl?: string;
  onSelectCategory: (filter: CollectionFilter) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  storeInfo,
  customLogoUrl,
  onSelectCategory,
  onOpenAdmin,
}) => {
  const scrollTo = (id: string, filter?: CollectionFilter) => {
    if (filter) onSelectCategory(filter);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#28060D] text-[#FAF7F2]/85 border-t border-[#C5A059]/30">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              aria-label="Malabar Gold & Diamonds Home"
            >
              <BrandLogo variant="light" customLogoUrl={customLogoUrl} />
            </a>
            <p className="mt-5 text-[14px] leading-[1.7] text-[#FAF7F2]/75 max-w-sm">
              Celebrating the beauty of life with timeless 22K gold, certified natural diamonds,
              and heirloom bridal collections crafted for every cherished milestone.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  label: 'Instagram',
                  href: 'https://www.instagram.com/malabargoldanddiamonds/',
                  icon: Instagram,
                },
                {
                  label: 'Facebook',
                  href: 'https://www.facebook.com/malabargoldanddiamonds/',
                  icon: Facebook,
                },
                {
                  label: 'YouTube',
                  href: 'https://www.youtube.com/user/malabargold',
                  icon: Youtube,
                },
                {
                  label: 'WhatsApp',
                  href: buildWhatsAppUrl(
                    `Hello ${storeInfo.businessName} (Dhanbad), I have an enquiry.`,
                    storeInfo.whatsappDigits
                  ),
                  icon: MessageCircle,
                },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center border border-[#C5A059]/35 text-[#FAECC6] hover:bg-[#C5A059] hover:text-[#28060D] transition-colors"
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-semibold text-[#FAECC6] tracking-wide">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Featured Collections', id: 'collections', filter: 'all' as CollectionFilter },
                { label: 'Bridal Showcase', id: 'bridal', filter: 'bridal' as CollectionFilter },
                { label: 'Our Services', id: 'services' },
                { label: 'Why Choose Us', id: 'trust' },
                { label: 'Visit Showroom', id: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id, link.filter);
                    }}
                    className="text-[#FAF7F2]/75 hover:text-[#FAECC6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-[#FAECC6]/90 hover:text-[#F6E2A8] transition-colors font-medium"
                >
                  Admin Panel
                </button>
              </li>
            </ul>
          </div>

          {/* Jewellery Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-semibold text-[#FAECC6] tracking-wide">
              Categories
            </h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              {(
                [
                  { label: 'Gold Jewellery', id: 'gold' },
                  { label: 'Diamond Jewellery', id: 'diamond' },
                  { label: 'Bridal Jewellery', id: 'bridal' },
                  { label: 'Necklace Sets', id: 'necklaces' },
                  { label: 'Earrings', id: 'earrings' },
                  { label: 'Bangles', id: 'bangles' },
                  { label: 'Rings', id: 'rings' },
                  { label: 'Mangalsutra', id: 'mangalsutra' },
                ] as { label: string; id: CollectionFilter }[]
              ).map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#collections"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('collections', cat.id);
                    }}
                    className="text-[#FAF7F2]/75 hover:text-[#FAECC6] transition-colors"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Address & Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xl font-semibold text-[#FAECC6] tracking-wide">
              Dhanbad Showroom
            </h3>
            <div className="mt-5 space-y-4 text-[14px] text-[#FAF7F2]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#EED28C] shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {storeInfo.addressLine1},
                  <br />
                  {storeInfo.addressLine2}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#EED28C] shrink-0" />
                <a
                  href={storeInfo.phoneHref}
                  className="hover:text-[#FAECC6] transition-colors tabular-nums"
                >
                  {storeInfo.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#EED28C] shrink-0" />
                <a
                  href={`mailto:${storeInfo.email}`}
                  className="hover:text-[#FAECC6] transition-colors break-all"
                >
                  {storeInfo.email}
                </a>
              </div>
            </div>
            <p className="mt-5 text-[12px] text-[#FAF7F2]/60">{storeInfo.hours}</p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-8 border-t border-[#FAF7F2]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#FAF7F2]/60">
          <p>© {new Date().getFullYear()} Malabar Gold &amp; Diamonds. All rights reserved.</p>
          <p>Saraidhela · Dhanbad · Jharkhand</p>
        </div>
      </div>
    </footer>
  );
};
