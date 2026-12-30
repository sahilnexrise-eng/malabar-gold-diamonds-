import React from 'react';
import {
  ArrowRight,
  Calendar,
  FileCheck2,
  Gem,
  Gift,
  HeartHandshake,
  MessageCircle,
  PencilRuler,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { ServiceIconKey, ServiceItem, StoreInfo, buildWhatsAppUrl } from '../data/jewelleryData';

const SERVICE_ICON_MAP: Record<
  ServiceIconKey,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  pencilRuler: PencilRuler,
  heartHandshake: HeartHandshake,
  refreshCw: RefreshCw,
  wrench: Wrench,
  fileCheck: FileCheck2,
  gift: Gift,
  gem: Gem,
  shieldCheck: ShieldCheck,
};

interface ServicesSectionProps {
  services: ServiceItem[];
  storeInfo: StoreInfo;
  onBookService: (serviceOption: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  storeInfo,
  onBookService,
}) => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#EBE3D5]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#B8913D]">
            Showroom Care &amp; Expertise
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-[48px] font-semibold text-[#3B0A14] leading-[1.1]">
            Our Services
          </h2>
          <div className="mx-auto mt-5 h-px w-16 bg-[#C5A059]" />
          <p className="mt-5 text-[15px] leading-[1.7] text-[#5C4E49]">
            Beyond our collections, our Saraidhela showroom offers dedicated care, transparent
            purity assessment, and personalised guidance for every piece you own.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((service) => {
            const Icon = SERVICE_ICON_MAP[service.iconKey] || Gem;
            const whatsappUrl = buildWhatsAppUrl(
              `Hello ${storeInfo.businessName} (Saraidhela, Dhanbad),\nI would like to enquire about your "${service.title}" service. Please share available timings and details.`,
              storeInfo.whatsappDigits
            );

            return (
              <article
                key={service.id}
                className="site-card bg-white border border-[#EAE0D2] p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A059] hover:shadow-[0_12px_30px_rgba(59,10,20,0.06)] reveal"
              >
                <div>
                  <div className="w-12 h-12 flex items-center justify-center bg-[#FAF7F2] border border-[#E2D6C5] text-[#CCA44F]">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>

                  <p className="mt-5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#B8913D]">
                    {service.detail}
                  </p>

                  <h3 className="mt-1.5 font-display text-[26px] font-semibold text-[#3B0A14] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.68] text-[#5C4E49]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#F0E8DC] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onBookService(service.serviceOption)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#3B0A14] hover:text-[#B8913D] transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#CCA44F]" />
                    <span>Book Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6B5D56] hover:text-[#3B0A14] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#B8913D]" />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
