import React from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { StoreInfo, buildWhatsAppUrl } from '../data/jewelleryData';

interface StoreLocationSectionProps {
  storeInfo: StoreInfo;
  onBookAppointment: () => void;
}

export const StoreLocationSection: React.FC<StoreLocationSectionProps> = ({
  storeInfo,
  onBookAppointment,
}) => {
  const storeWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${storeInfo.businessName}, I would like directions and showroom details for your Saraidhela, Dhanbad store.`,
    storeInfo.whatsappDigits
  );

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Store Details */}
          <div className="lg:col-span-5 flex flex-col justify-between reveal">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#B8913D]">
                Flagship Showroom · Dhanbad
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-[46px] font-semibold leading-[1.08] text-[#3B0A14]">
                Visit Our Store
              </h2>
              <div className="mt-5 h-px w-16 bg-[#D8B464]" />

              <p className="mt-6 font-display text-2xl font-semibold text-[#1C1513]">
                {storeInfo.businessName}
              </p>

              <div className="mt-6 space-y-5 text-[15px] text-[#3D3330]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#CCA44F] shrink-0 mt-0.5" strokeWidth={1.65} />
                  <div>
                    <p className="font-medium text-[#1C1513]">Address</p>
                    <p className="mt-1 leading-relaxed text-[#524641]">
                      {storeInfo.addressLine1},
                      <br />
                      {storeInfo.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#CCA44F] shrink-0 mt-0.5" strokeWidth={1.65} />
                  <div>
                    <p className="font-medium text-[#1C1513]">Contact Number</p>
                    <a
                      href={storeInfo.phoneHref}
                      className="mt-1 inline-block text-[16px] font-semibold text-[#3B0A14] hover:text-[#B8913D] transition-colors tabular-nums"
                    >
                      {storeInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#CCA44F] shrink-0 mt-0.5" strokeWidth={1.65} />
                  <div>
                    <p className="font-medium text-[#1C1513]">Showroom Hours</p>
                    <p className="mt-1 text-[#524641]">{storeInfo.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3">
              <div className="flex flex-wrap gap-3">
                <a
                  href={storeInfo.phoneHref}
                  className="flex-1 min-w-[160px] py-3.5 px-6 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#F6E2A8]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={storeInfo.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] py-3.5 px-6 bg-[#D8B464] text-[#28060D] hover:bg-[#F6E2A8] text-[13px] font-semibold tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={storeWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[180px] py-3 px-5 border border-[#C5A059]/70 text-[#3B0A14] hover:bg-white text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#B8913D]" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="flex-1 min-w-[180px] py-3 px-5 border border-[#3B0A14]/25 text-[#3B0A14] hover:bg-white text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  Book Private Visit
                </button>
              </div>
            </div>
          </div>

          {/* Right: Refined Showroom Location Map Card */}
          <div className="lg:col-span-7 reveal">
            <div className="relative h-full min-h-[380px] lg:min-h-[460px] bg-[#EFE8DC] border border-[#DDD1C0] overflow-hidden flex flex-col justify-between">
              {/* Architectural cartographic road & grid vector */}
              <svg
                viewBox="0 0 800 520"
                className="absolute inset-0 w-full h-full object-cover"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <rect width="800" height="520" fill="#F2ECE1" />
                {/* Soft urban blocks */}
                <path d="M0 0H210V150H0Z" fill="#E8E0D1" fillOpacity="0.6" />
                <path d="M260 20H520V145H260Z" fill="#E8E0D1" fillOpacity="0.45" />
                <path d="M565 10H800V180H565Z" fill="#E8E0D1" fillOpacity="0.55" />
                <path d="M20 210H245V390H20Z" fill="#E8E0D1" fillOpacity="0.5" />
                <path d="M550 245H785V455H550Z" fill="#E8E0D1" fillOpacity="0.45" />
                <path d="M280 285H505V480H280Z" fill="#E6DDCC" fillOpacity="0.55" />

                {/* Secondary streets */}
                <path
                  d="M0 175 L800 175 M0 410 L800 410 M240 0 L240 520 M540 0 L540 520"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                />
                <path
                  d="M110 0 L150 520 M660 0 L635 520 M0 305 L800 285"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeOpacity="0.8"
                />

                {/* Main Corridor: Govindpur Road */}
                <path
                  d="M-20 430 Q 260 275, 420 235 T 830 95"
                  stroke="#DFD1B8"
                  strokeWidth="26"
                  fill="none"
                />
                <path
                  d="M-20 430 Q 260 275, 420 235 T 830 95"
                  stroke="#FFFFFF"
                  strokeWidth="18"
                  fill="none"
                />
                <path
                  d="M-20 430 Q 260 275, 420 235 T 830 95"
                  stroke="#C5A059"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  strokeOpacity="0.55"
                  fill="none"
                />

                {/* Subtle Road Typography */}
                <text
                  x="160"
                  y="328"
                  transform="rotate(-24 160 328)"
                  fill="#6E5D4F"
                  fontSize="13"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                  letterSpacing="2.2"
                >
                  GOVINDPUR ROAD
                </text>
                <text
                  x="575"
                  y="148"
                  transform="rotate(-17 575 148)"
                  fill="#6E5D4F"
                  fontSize="12"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  SARAIDHELA
                </text>
                <text
                  x="60"
                  y="455"
                  fill="#8C7B6E"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="2.5"
                >
                  DHANBAD · JHARKHAND
                </text>

                {/* Location Pin Halo */}
                <circle cx="420" cy="235" r="56" fill="#C5A059" fillOpacity="0.14" />
                <circle cx="420" cy="235" r="30" fill="#3B0A14" fillOpacity="0.12" />
              </svg>

              {/* Top discreet caption */}
              <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between">
                <span className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#4A0E1B] bg-white/92 backdrop-blur-xs px-3.5 py-2 border border-[#DDD1C0]">
                  Saraidhela · Dhanbad
                </span>
              </div>

              {/* Center Showroom Marker */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto px-4 pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-[#3B0A14] border-2 border-[#FAECC6] shadow-[0_12px_30px_rgba(59,10,20,0.35)] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#FAECC6]" strokeWidth={1.9} />
                </div>
                <div className="mt-3 bg-[#3B0A14] text-[#FAF7F2] px-5 py-2.5 shadow-lg text-center">
                  <p className="font-display text-[19px] font-semibold tracking-wide leading-tight">
                    Malabar Gold &amp; Diamonds
                  </p>
                  <p className="text-[11px] text-[#FAECC6] mt-0.5 tracking-[0.04em]">
                    Plot No. 165, Govindpur Road
                  </p>
                </div>
              </div>

              {/* Bottom action strip */}
              <div className="relative z-10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-white/94 backdrop-blur-xs border-t border-[#DDD1C0]">
                <p className="text-[13px] text-[#4A3F3A] max-w-md">
                  Open live turn-by-turn navigation in Google Maps directly to our Saraidhela showroom entrance.
                </p>
                <a
                  href={storeInfo.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#3B0A14] hover:text-[#B8913D] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#C5A059]"
                >
                  <span>Open in Google Maps</span>
                  <Navigation className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
