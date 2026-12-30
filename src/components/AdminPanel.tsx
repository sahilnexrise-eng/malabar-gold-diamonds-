import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Edit3,
  ExternalLink,
  Gem,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Palette,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  Upload,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { JewelleryImage } from './JewelleryImage';
import { ThemeCustomizer } from './ThemeCustomizer';
import { SiteThemeConfig, resizeImageToDataUrl } from '../data/themeConfig';
import {
  ADMIN_IMAGE_OPTIONS,
  AppointmentRecord,
  AppointmentStatus,
  CollectionFilter,
  JEWELLERY_CATEGORIES,
  JewelleryProduct,
  ServiceIconKey,
  ServiceItem,
  StoreInfo,
  buildWhatsAppUrl,
  formatINR,
} from '../data/jewelleryData';

type AdminTab = 'overview' | 'appearance' | 'catalog' | 'services' | 'appointments' | 'settings';

interface AdminPanelProps {
  products: JewelleryProduct[];
  services: ServiceItem[];
  appointments: AppointmentRecord[];
  storeInfo: StoreInfo;
  theme: SiteThemeConfig;
  onChangeTheme: (next: SiteThemeConfig) => void;
  onResetTheme: () => void;
  onExitToStorefront: () => void;
  onSaveProduct: (product: JewelleryProduct, isNew: boolean) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveService: (service: ServiceItem, isNew: boolean) => void;
  onDeleteService: (serviceId: string) => void;
  onSaveAppointment: (appointment: AppointmentRecord, isNew: boolean) => void;
  onUpdateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  onDeleteAppointment: (id: string) => void;
  onUpdateStoreInfo: (next: StoreInfo) => void;
  onResetDefaults: () => void;
}

const NAV_ITEMS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'appearance', label: 'Colors, Fonts & Design', icon: Palette },
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'catalog', label: 'Jewellery Catalog', icon: Gem },
  { id: 'services', label: 'Showroom Services', icon: Wrench },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'settings', label: 'Store Settings', icon: Settings },
];

const CATEGORY_OPTIONS: { id: Exclude<CollectionFilter, 'all'>; label: string }[] =
  JEWELLERY_CATEGORIES.map((c) => ({ id: c.id, label: c.name }));

const SERVICE_ICON_CHOICES: { key: ServiceIconKey; label: string }[] = [
  { key: 'pencilRuler', label: 'Design / Bespoke' },
  { key: 'heartHandshake', label: 'Consultation' },
  { key: 'refreshCw', label: 'Exchange / Purity' },
  { key: 'wrench', label: 'Repair & Care' },
  { key: 'fileCheck', label: 'Certification' },
  { key: 'gift', label: 'Gifting' },
  { key: 'gem', label: 'Diamonds / Gems' },
  { key: 'shieldCheck', label: 'Assurance' },
];

const STATUS_STYLE: Record<AppointmentStatus, string> = {
  Pending: 'text-amber-800 bg-amber-50 border border-amber-200',
  Confirmed: 'text-emerald-800 bg-emerald-50 border border-emerald-200',
  Completed: 'text-[#3B0A14] bg-[#FAF7F2] border border-[#DDD1C0]',
};

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  services,
  appointments,
  storeInfo,
  theme,
  onChangeTheme,
  onResetTheme,
  onExitToStorefront,
  onSaveProduct,
  onDeleteProduct,
  onSaveService,
  onDeleteService,
  onSaveAppointment,
  onUpdateAppointmentStatus,
  onDeleteAppointment,
  onUpdateStoreInfo,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('appearance');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Catalog filters & editor
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<string>('all');
  const [editingProduct, setEditingProduct] = useState<JewelleryProduct | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [confirmDeleteProductId, setConfirmDeleteProductId] = useState<string | null>(null);

  // Service editor
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isNewService, setIsNewService] = useState(false);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<string | null>(null);

  // Appointments filters & modal
  const [appointmentSearch, setAppointmentSearch] = useState('');
  const [appointmentStatusFilter, setAppointmentStatusFilter] = useState<'all' | AppointmentStatus>(
    'all'
  );
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
  const [newAppt, setNewAppt] = useState({
    name: '',
    phone: '',
    preferredDate: '',
    interest: 'Bridal Jewellery Consultation',
    notes: '',
  });

  // Store Settings draft
  const [settingsDraft, setSettingsDraft] = useState<StoreInfo>(storeInfo);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const pendingCount = useMemo(
    () => appointments.filter((a) => a.status === 'Pending').length,
    [appointments]
  );

  const totalCatalogValue = useMemo(
    () => products.reduce((sum, p) => sum + p.price, 0),
    [products]
  );

  const avgProductPrice = products.length ? Math.round(totalCatalogValue / products.length) : 0;

  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    CATEGORY_OPTIONS.forEach((c) => counts.set(c.id, 0));
    products.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    });
    return CATEGORY_OPTIONS.map((c) => ({
      id: c.id,
      label: c.label,
      count: counts.get(c.id) || 0,
      pct: products.length ? Math.round(((counts.get(c.id) || 0) / products.length) * 100) : 0,
    }));
  }, [products]);

  const filteredCatalog = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        catalogCategory === 'all' ||
        p.category === catalogCategory ||
        p.tags.includes(catalogCategory as Exclude<CollectionFilter, 'all'>);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.purity.toLowerCase().includes(q)
      );
    });
  }, [products, catalogSearch, catalogCategory]);

  const filteredAppointments = useMemo(() => {
    const q = appointmentSearch.trim().toLowerCase();
    return appointments.filter((a) => {
      if (appointmentStatusFilter !== 'all' && a.status !== appointmentStatusFilter) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q) ||
        a.interest.toLowerCase().includes(q)
      );
    });
  }, [appointments, appointmentSearch, appointmentStatusFilter]);

  const openAddProduct = () => {
    const defaultImg = ADMIN_IMAGE_OPTIONS[0];
    setIsNewProduct(true);
    setEditingProduct({
      id: `item-${Date.now()}`,
      sku: `MGD-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      collection: 'Signature Heritage',
      category: 'gold',
      tags: ['gold'],
      purity: '22K Yellow Gold',
      weight: '24.00 g',
      price: 210000,
      shortDescription: '',
      description: '',
      occasion: 'Festive & Bridal',
      image: defaultImg.src,
      imageClass: defaultImg.imageClass,
    });
  };

  const openEditProduct = (product: JewelleryProduct) => {
    setIsNewProduct(false);
    setEditingProduct({ ...product, tags: [...product.tags] });
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    const cleanedTags = Array.from(
      new Set([editingProduct.category, ...editingProduct.tags])
    ) as Exclude<CollectionFilter, 'all'>[];
    const finalProduct: JewelleryProduct = {
      ...editingProduct,
      name: editingProduct.name.trim(),
      sku: editingProduct.sku.trim() || `MGD-${Date.now().toString().slice(-4)}`,
      collection: editingProduct.collection.trim() || 'Signature Collection',
      shortDescription:
        editingProduct.shortDescription.trim() ||
        'Exquisite handcrafted piece from our Saraidhela showroom collection.',
      description:
        editingProduct.description.trim() ||
        editingProduct.shortDescription.trim() ||
        'Exquisite handcrafted piece from our Saraidhela showroom collection.',
      tags: cleanedTags,
      price: Math.max(0, Number(editingProduct.price) || 0),
    };
    onSaveProduct(finalProduct, isNewProduct);
    setEditingProduct(null);
  };

  const openAddService = () => {
    setIsNewService(true);
    setEditingService({
      id: `srv-${Date.now()}`,
      title: '',
      detail: 'In-Store · By Appointment',
      description: '',
      serviceOption: '',
      iconKey: 'gem',
    });
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title.trim()) return;
    const finalService: ServiceItem = {
      ...editingService,
      title: editingService.title.trim(),
      serviceOption: editingService.serviceOption.trim() || editingService.title.trim(),
      detail: editingService.detail.trim() || 'In-Store · Showroom',
      description: editingService.description.trim(),
    };
    onSaveService(finalService, isNewService);
    setEditingService(null);
  };

  const handleCreateManualAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppt.name.trim() || !newAppt.phone.trim()) return;
    onSaveAppointment(
      {
        id: `apt-${Date.now()}`,
        name: newAppt.name.trim(),
        phone: newAppt.phone.trim(),
        preferredDate: newAppt.preferredDate || 'Walk-in / Flexible',
        interest: newAppt.interest,
        notes: newAppt.notes.trim(),
        status: 'Pending',
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      },
      true
    );
    setNewAppt({
      name: '',
      phone: '',
      preferredDate: '',
      interest: 'Bridal Jewellery Consultation',
      notes: '',
    });
    setIsNewAppointmentOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedDigits = settingsDraft.whatsappDigits.replace(/\D/g, '') || '917250082916';
    const next: StoreInfo = {
      ...settingsDraft,
      whatsappDigits: cleanedDigits,
      fullAddress: `${settingsDraft.addressLine1.trim()}, ${settingsDraft.addressLine2.trim()}`,
      phoneHref: `tel:${settingsDraft.phoneDisplay.replace(/[^\d+]/g, '')}`,
    };
    onUpdateStoreInfo(next);
    setSettingsSaved(true);
    window.setTimeout(() => setSettingsSaved(false), 2600);
  };

  const activeNavLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Overview';

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#2E070F] text-[#FAF7F2]">
      <div className="h-16 px-5 border-b border-[#C5A059]/20 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className="text-left"
          aria-label="Malabar Admin Home"
        >
          <BrandLogo variant="light" compact customLogoUrl={theme.customLogoUrl} />
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden w-9 h-9 flex items-center justify-center text-[#FAF7F2]/80 hover:text-[#FAECC6]"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 pt-5 pb-2">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAECC6]/70">
          Showroom Console
        </p>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setMobileNavOpen(false);
              }}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-[13px] font-medium transition-colors ${
                active
                  ? 'bg-[#4A0E1B] text-[#F6E2A8] border border-[#C5A059]/40'
                  : 'text-[#FAF7F2]/80 hover:text-[#FAECC6] hover:bg-[#3B0A14] border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3 whitespace-nowrap">
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.65} />
                <span>{label}</span>
              </span>
              {id === 'appointments' && pendingCount > 0 && (
                <span className="text-[11px] font-semibold text-[#F6E2A8] tabular-nums">
                  {pendingCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#C5A059]/20 space-y-2">
        <button
          type="button"
          onClick={onExitToStorefront}
          className="w-full py-2.5 px-3.5 bg-[#D8B464] text-[#28060D] hover:bg-[#F6E2A8] text-[12px] font-semibold tracking-[0.06em] uppercase flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Storefront</span>
        </button>
        <p className="text-[11px] text-center text-[#FAF7F2]/55 pt-1">
          Changes saved locally in browser
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAF7F2] text-[#1C1513]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[256px] shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#1A050A]/65 backdrop-blur-xs flex"
          onClick={() => setMobileNavOpen(false)}
        >
          <div className="w-[264px] max-w-[82vw] h-full" onClick={(e) => e.stopPropagation()}>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#EAE0D2] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#3B0A14] hover:bg-[#FAF7F2]"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-[13px] min-w-0">
              <span className="text-[#7B6B64] hidden sm:inline whitespace-nowrap">
                Admin Panel
              </span>
              <span className="text-[#C7B9A6] hidden sm:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-display text-2xl sm:text-[26px] font-semibold text-[#3B0A14] truncate leading-none">
                {activeNavLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onExitToStorefront}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#DDD1C0] text-[#3B0A14] hover:bg-[#FAF7F2] text-[12px] font-semibold tracking-[0.04em] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </button>

            {activeTab === 'services' ? (
              <button
                type="button"
                onClick={openAddService}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[12px] font-semibold tracking-[0.04em] transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-[#F6E2A8]" />
                <span>Add Service</span>
              </button>
            ) : activeTab === 'appointments' ? (
              <button
                type="button"
                onClick={() => setIsNewAppointmentOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[12px] font-semibold tracking-[0.04em] transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-[#F6E2A8]" />
                <span>Log Visit</span>
              </button>
            ) : activeTab !== 'settings' ? (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('catalog');
                  openAddProduct();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[12px] font-semibold tracking-[0.04em] transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-[#F6E2A8]" />
                <span>Add Jewellery</span>
              </button>
            ) : null}
          </div>
        </header>

        {/* Tab Views */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
          {/* APPEARANCE & DESIGN CUSTOMIZER */}
          {activeTab === 'appearance' && (
            <ThemeCustomizer
              theme={theme}
              storeInfo={storeInfo}
              onChangeTheme={onChangeTheme}
              onResetTheme={onResetTheme}
              onPreviewFullSite={onExitToStorefront}
            />
          )}

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* 4-Column Flat KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {[
                  {
                    label: 'Catalog Pieces',
                    value: String(products.length),
                    meta: `Avg. ${formatINR(avgProductPrice)}`,
                  },
                  {
                    label: 'Total Catalog Value',
                    value: formatINR(totalCatalogValue),
                    meta: 'Indicative showroom sum',
                  },
                  {
                    label: 'Showroom Services',
                    value: String(services.length),
                    meta: 'Live on storefront',
                  },
                  {
                    label: 'Appointments',
                    value: String(appointments.length),
                    meta: `${pendingCount} pending review`,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-[#EAE0D2] p-5 flex flex-col justify-between"
                  >
                    <p className="text-[12px] font-medium text-[#7B6B64]">{stat.label}</p>
                    <p className="mt-2 font-display text-3xl sm:text-[34px] font-semibold text-[#3B0A14] leading-none tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[12px] text-[#B8913D] tabular-nums">{stat.meta}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Category Inventory Breakdown */}
                <div className="lg:col-span-5 bg-white border border-[#EAE0D2] p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                      Inventory by Category
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('catalog')}
                      className="text-[12px] font-semibold text-[#B8913D] hover:text-[#3B0A14] transition-colors whitespace-nowrap"
                    >
                      Manage
                    </button>
                  </div>
                  <div className="space-y-4">
                    {categoryBreakdown.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between text-[13px] mb-1.5">
                          <span className="font-medium text-[#1C1513]">{item.label}</span>
                          <span className="text-[#7B6B64] tabular-nums">
                            {item.count} {item.count === 1 ? 'piece' : 'pieces'}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-[#F4EFE6] overflow-hidden">
                          <div
                            className="h-full bg-[#C5A059] transition-all duration-300"
                            style={{ width: `${Math.max(item.count > 0 ? 6 : 0, item.pct)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Appointments */}
                <div className="lg:col-span-7 bg-white border border-[#EAE0D2] p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                      Recent Appointments
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('appointments')}
                      className="text-[12px] font-semibold text-[#B8913D] hover:text-[#3B0A14] transition-colors whitespace-nowrap"
                    >
                      View All
                    </button>
                  </div>

                  {appointments.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 text-center border border-dashed border-[#DDD1C0] bg-[#FAF7F2]/60 px-6">
                      <Calendar className="w-8 h-8 text-[#CCA44F] mb-3" strokeWidth={1.4} />
                      <p className="font-display text-xl text-[#3B0A14]">
                        No showroom appointments yet
                      </p>
                      <p className="mt-1.5 text-[13px] text-[#6B5D56] max-w-sm">
                        Bookings submitted through the storefront&apos;s Concierge drawer appear
                        here automatically.
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsNewAppointmentOpen(true)}
                        className="mt-5 px-4 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[12px] font-semibold tracking-[0.04em]"
                      >
                        Log First Visit
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[13px]">
                        <thead>
                          <tr className="border-b border-[#EAE0D2] text-[#7B6B64] font-medium">
                            <th className="py-2.5 pr-4">Client</th>
                            <th className="py-2.5 pr-4">Interest</th>
                            <th className="py-2.5 pr-4">Date</th>
                            <th className="py-2.5 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0E8DC]">
                          {appointments.slice(0, 5).map((apt) => (
                            <tr key={apt.id} className="hover:bg-[#FAF7F2]/70">
                              <td className="py-3 pr-4">
                                <p className="font-medium text-[#1C1513]">{apt.name}</p>
                                <p className="text-[12px] text-[#7B6B64] tabular-nums">
                                  {apt.phone}
                                </p>
                              </td>
                              <td className="py-3 pr-4 text-[#4A3F3A]">{apt.interest}</td>
                              <td className="py-3 pr-4 text-[#5C4E49] tabular-nums whitespace-nowrap">
                                {apt.preferredDate}
                              </td>
                              <td className="py-3 text-right">
                                <span
                                  className={`inline-block px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLE[apt.status]}`}
                                >
                                  {apt.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              {/* Showroom Snapshot Strip */}
              <div className="bg-white border border-[#EAE0D2] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B8913D]">
                    Active Showroom Configuration
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[#3B0A14]">
                    {storeInfo.businessName}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#5C4E49]">
                    {storeInfo.fullAddress} · {storeInfo.phoneDisplay} · {storeInfo.hours}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsDraft(storeInfo);
                    setActiveTab('settings');
                  }}
                  className="px-4 py-2.5 border border-[#DDD1C0] text-[#3B0A14] hover:bg-[#FAF7F2] text-[12px] font-semibold whitespace-nowrap shrink-0"
                >
                  Edit Store Details
                </button>
              </div>
            </div>
          )}

          {/* JEWELLERY CATALOG */}
          {activeTab === 'catalog' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#EAE0D2] p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#8E8079] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search by piece name, SKU, collection, or purity..."
                    className="w-full pl-9 pr-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={catalogCategory}
                    onChange={(e) => setCatalogCategory(e.target.value)}
                    aria-label="Filter catalog by category"
                    className="px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                  >
                    <option value="all">All Categories ({products.length})</option>
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-white border border-[#EAE0D2] overflow-hidden">
                {filteredCatalog.length === 0 ? (
                  <div className="py-16 px-6 text-center">
                    <Gem className="w-9 h-9 text-[#CCA44F] mx-auto mb-3" strokeWidth={1.35} />
                    <p className="font-display text-2xl text-[#3B0A14]">
                      No jewellery pieces match
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#6B5D56]">
                      Adjust your search filter or add a new piece to the showroom catalog.
                    </p>
                    <button
                      type="button"
                      onClick={openAddProduct}
                      className="mt-5 px-5 py-2.5 bg-[#3B0A14] text-[#FAF7F2] text-[12px] font-semibold tracking-[0.04em]"
                    >
                      Add Jewellery Piece
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px]">
                      <thead>
                        <tr className="bg-[#FAF7F2] border-b border-[#EAE0D2] text-[#6B5D56] font-semibold">
                          <th className="py-3 px-4">Piece</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Purity &amp; Weight</th>
                          <th className="py-3 px-4 text-right">Indicative Price</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0E8DC]">
                        {filteredCatalog.map((product) => (
                          <tr key={product.id} className="hover:bg-[#FAF7F2]/65 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3.5 min-w-[240px]">
                                <JewelleryImage
                                  src={product.image}
                                  alt={product.name}
                                  containerClassName="w-12 h-12 shrink-0 border border-[#EAE0D2]"
                                  className={product.imageClass}
                                />
                                <div className="min-w-0">
                                  <p className="font-medium text-[#1C1513] truncate">
                                    {product.name}
                                  </p>
                                  <p className="text-[12px] text-[#7B6B64] truncate">
                                    {product.sku} · {product.collection}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 capitalize text-[#4A3F3A] whitespace-nowrap">
                              {product.category}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <p className="text-[#1C1513]">{product.purity}</p>
                              <p className="text-[12px] text-[#7B6B64] tabular-nums">
                                {product.weight}
                              </p>
                            </td>
                            <td className="py-3 px-4 text-right font-semibold text-[#1C1513] tabular-nums whitespace-nowrap">
                              {formatINR(product.price)}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              {confirmDeleteProductId === product.id ? (
                                <span className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onDeleteProduct(product.id);
                                      setConfirmDeleteProductId(null);
                                    }}
                                    className="px-2.5 py-1 bg-red-700 text-white text-[11px] font-semibold"
                                  >
                                    Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteProductId(null)}
                                    className="px-2 py-1 text-[11px] text-[#6B5D56] hover:text-[#1C1513]"
                                  >
                                    Cancel
                                  </button>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => openEditProduct(product)}
                                    className="w-8 h-8 inline-flex items-center justify-center text-[#5C4E49] hover:text-[#3B0A14] hover:bg-[#FAF7F2]"
                                    aria-label={`Edit ${product.name}`}
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteProductId(product.id)}
                                    className="w-8 h-8 inline-flex items-center justify-center text-[#8E8079] hover:text-red-700 hover:bg-red-50"
                                    aria-label={`Delete ${product.name}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SHOWROOM SERVICES */}
          {activeTab === 'services' && (
            <div className="bg-white border border-[#EAE0D2] overflow-hidden">
              {services.length === 0 ? (
                <div className="py-16 px-6 text-center">
                  <Wrench className="w-9 h-9 text-[#CCA44F] mx-auto mb-3" strokeWidth={1.35} />
                  <p className="font-display text-2xl text-[#3B0A14]">No services listed</p>
                  <button
                    type="button"
                    onClick={openAddService}
                    className="mt-5 px-5 py-2.5 bg-[#3B0A14] text-[#FAF7F2] text-[12px] font-semibold"
                  >
                    Add First Service
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#F0E8DC]">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF7F2]/60"
                    >
                      <div className="min-w-0 max-w-2xl">
                        <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#B8913D]">
                          {service.detail}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#3B0A14]">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C4E49]">
                          {service.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {confirmDeleteServiceId === service.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteService(service.id);
                                setConfirmDeleteServiceId(null);
                              }}
                              className="px-3 py-1.5 bg-red-700 text-white text-[12px] font-semibold"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteServiceId(null)}
                              className="px-2.5 py-1.5 text-[12px] text-[#6B5D56]"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setIsNewService(false);
                                setEditingService({ ...service });
                              }}
                              className="px-3 py-1.5 border border-[#DDD1C0] text-[#3B0A14] hover:bg-white text-[12px] font-medium inline-flex items-center gap-1.5"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteServiceId(service.id)}
                              className="w-9 h-9 inline-flex items-center justify-center text-[#8E8079] hover:text-red-700 hover:bg-red-50"
                              aria-label={`Delete ${service.title}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* APPOINTMENTS */}
          {activeTab === 'appointments' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#EAE0D2] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#8E8079] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={appointmentSearch}
                    onChange={(e) => setAppointmentSearch(e.target.value)}
                    placeholder="Search client name, phone, or interest..."
                    className="w-full pl-9 pr-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2] overflow-x-auto">
                  {(['all', 'Pending', 'Confirmed', 'Completed'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setAppointmentStatusFilter(status)}
                      className={`px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                        appointmentStatusFilter === status
                          ? 'bg-[#3B0A14] text-[#FAF7F2]'
                          : 'text-[#5C4E49] hover:text-[#3B0A14]'
                      }`}
                    >
                      {status === 'all' ? 'All' : status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#EAE0D2] overflow-hidden">
                {filteredAppointments.length === 0 ? (
                  <div className="py-16 px-6 text-center">
                    <Calendar className="w-9 h-9 text-[#CCA44F] mx-auto mb-3" strokeWidth={1.35} />
                    <p className="font-display text-2xl text-[#3B0A14]">
                      {appointments.length === 0
                        ? 'No showroom appointments yet'
                        : 'No matching appointments'}
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#6B5D56] max-w-md mx-auto">
                      Client appointment requests from the storefront appear here. You can also log
                      a phone or walk-in consultation manually.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsNewAppointmentOpen(true)}
                      className="mt-5 px-5 py-2.5 bg-[#3B0A14] text-[#FAF7F2] text-[12px] font-semibold"
                    >
                      Log Appointment
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px]">
                      <thead>
                        <tr className="bg-[#FAF7F2] border-b border-[#EAE0D2] text-[#6B5D56] font-semibold">
                          <th className="py-3 px-4">Client</th>
                          <th className="py-3 px-4">Interest</th>
                          <th className="py-3 px-4">Visit Date</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0E8DC]">
                        {filteredAppointments.map((apt) => (
                          <tr key={apt.id} className="hover:bg-[#FAF7F2]/60">
                            <td className="py-3 px-4">
                              <p className="font-medium text-[#1C1513]">{apt.name}</p>
                              <p className="text-[12px] text-[#7B6B64] tabular-nums">
                                {apt.phone} · Logged {apt.createdAt}
                              </p>
                            </td>
                            <td className="py-3 px-4 text-[#4A3F3A]">
                              <p>{apt.interest}</p>
                              {apt.notes && (
                                <p className="text-[12px] text-[#7B6B64] mt-0.5">{apt.notes}</p>
                              )}
                            </td>
                            <td className="py-3 px-4 text-[#4A3F3A] tabular-nums whitespace-nowrap">
                              {apt.preferredDate}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                value={apt.status}
                                onChange={(e) =>
                                  onUpdateAppointmentStatus(
                                    apt.id,
                                    e.target.value as AppointmentStatus
                                  )
                                }
                                aria-label={`Status for ${apt.name}`}
                                className={`px-2.5 py-1 text-[12px] font-medium focus:outline-none ${STATUS_STYLE[apt.status]}`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Completed">Completed</option>
                              </select>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <span className="inline-flex items-center gap-1">
                                <a
                                  href={buildWhatsAppUrl(
                                    `Namaste ${apt.name}, this is ${storeInfo.businessName} (Saraidhela, Dhanbad) regarding your ${apt.interest} appointment (${apt.preferredDate}).`,
                                    apt.phone
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-8 h-8 inline-flex items-center justify-center text-[#B8913D] hover:bg-[#FAF7F2]"
                                  aria-label={`Message ${apt.name} on WhatsApp`}
                                >
                                  <MessageCircle className="w-4 h-4" />
                                </a>
                                <button
                                  type="button"
                                  onClick={() => onDeleteAppointment(apt.id)}
                                  className="w-8 h-8 inline-flex items-center justify-center text-[#8E8079] hover:text-red-700 hover:bg-red-50"
                                  aria-label={`Delete appointment for ${apt.name}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STORE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <form
                onSubmit={handleSaveSettings}
                className="bg-white border border-[#EAE0D2] p-6 sm:p-8 space-y-5"
              >
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                    Showroom Information
                  </h2>
                  <p className="text-[13px] text-[#6B5D56] mt-1">
                    Updates apply immediately across the Store Location section, Footer, Call
                    buttons, and WhatsApp links.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="st-name"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="st-name"
                      type="text"
                      required
                      value={settingsDraft.businessName}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, businessName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="st-addr1"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      Address Line 1
                    </label>
                    <input
                      id="st-addr1"
                      type="text"
                      required
                      value={settingsDraft.addressLine1}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, addressLine1: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="st-addr2"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      Address Line 2
                    </label>
                    <input
                      id="st-addr2"
                      type="text"
                      required
                      value={settingsDraft.addressLine2}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, addressLine2: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="st-phone"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      Display Phone Number
                    </label>
                    <input
                      id="st-phone"
                      type="text"
                      required
                      value={settingsDraft.phoneDisplay}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="st-wa"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      WhatsApp Digits (with country code)
                    </label>
                    <input
                      id="st-wa"
                      type="text"
                      required
                      value={settingsDraft.whatsappDigits}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, whatsappDigits: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="st-hours"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      Showroom Hours
                    </label>
                    <input
                      id="st-hours"
                      type="text"
                      required
                      value={settingsDraft.hours}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, hours: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="st-email"
                      className="block text-[12px] font-semibold text-[#3B0A14] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="st-email"
                      type="email"
                      required
                      value={settingsDraft.email}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold tracking-[0.04em] inline-flex items-center gap-2"
                  >
                    {settingsSaved ? (
                      <>
                        <Check className="w-4 h-4 text-[#F6E2A8]" />
                        <span>Saved to Storefront</span>
                      </>
                    ) : (
                      <span>Save Changes</span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onExitToStorefront}
                    className="text-[13px] font-medium text-[#B8913D] hover:text-[#3B0A14]"
                  >
                    Preview Storefront
                  </button>
                </div>
              </form>

              <div className="bg-white border border-[#EAE0D2] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-[#1C1513]">Reset Storefront Defaults</p>
                  <p className="text-[13px] text-[#6B5D56] mt-0.5">
                    Restores the original catalog, services, and Dhanbad showroom details.
                  </p>
                </div>
                {confirmReset ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmReset(false);
                      }}
                      className="px-4 py-2 bg-red-700 text-white text-[12px] font-semibold"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-2 text-[12px] text-[#6B5D56]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="px-4 py-2 border border-[#DDD1C0] text-[#3B0A14] hover:bg-[#FAF7F2] text-[12px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* PRODUCT ADD/EDIT MODAL */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#1A050A]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={handleProductSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white shadow-2xl max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#EAE0D2] flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                {isNewProduct ? 'Add Jewellery Piece' : 'Edit Jewellery Piece'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-9 h-9 flex items-center justify-center text-[#5C4E49] hover:text-[#3B0A14]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">SKU</label>
                <input
                  type="text"
                  required
                  value={editingProduct.sku}
                  onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Category
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as Exclude<CollectionFilter, 'all'>,
                    })
                  }
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Collection Line
                </label>
                <input
                  type="text"
                  value={editingProduct.collection}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, collection: e.target.value })
                  }
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Purity &amp; Metal
                </label>
                <input
                  type="text"
                  value={editingProduct.purity}
                  onChange={(e) => setEditingProduct({ ...editingProduct, purity: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Weight / Carat
                </label>
                <input
                  type="text"
                  value={editingProduct.weight}
                  onChange={(e) => setEditingProduct({ ...editingProduct, weight: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Price (INR)
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none tabular-nums"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-[12px] font-semibold text-[#3B0A14]">
                    Product Image
                  </label>
                  <label className="px-3 py-1 bg-[#FAF7F2] border border-[#DDD1C0] text-[#3B0A14] hover:border-[#C5A059] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#B8913D]" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file || !editingProduct) return;
                        try {
                          const dataUrl = await resizeImageToDataUrl(file, 1000, 0.82);
                          setEditingProduct({
                            ...editingProduct,
                            image: dataUrl,
                            imageClass: 'object-center',
                          });
                        } catch {
                          // ignore invalid image
                        }
                      }}
                    />
                  </label>
                </div>
                <select
                  value={
                    ADMIN_IMAGE_OPTIONS.some((o) => o.src === editingProduct.image)
                      ? editingProduct.image
                      : ''
                  }
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const matched = ADMIN_IMAGE_OPTIONS.find((opt) => opt.src === e.target.value);
                    setEditingProduct({
                      ...editingProduct,
                      image: e.target.value,
                      imageClass: matched?.imageClass || 'object-center',
                    });
                  }}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                >
                  <option value="">Or pick from showroom gallery...</option>
                  {ADMIN_IMAGE_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.src}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={editingProduct.image.startsWith('data:') ? '' : editingProduct.image}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      image: e.target.value,
                      imageClass: 'object-center',
                    })
                  }
                  placeholder={
                    editingProduct.image.startsWith('data:')
                      ? 'Uploaded image active (paste URL to replace)'
                      : 'Or paste image URL...'
                  }
                  className="w-full px-3 py-1.5 text-[12px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editingProduct.shortDescription}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, shortDescription: e.target.value })
                  }
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#EAE0D2] bg-[#FAF7F2] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 border border-[#DDD1C0] bg-white text-[#5C4E49] text-[13px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold"
              >
                {isNewProduct ? 'Add Piece' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SERVICE ADD/EDIT MODAL */}
      {editingService && (
        <div
          className="fixed inset-0 z-50 bg-[#1A050A]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingService(null)}
        >
          <form
            onSubmit={handleServiceSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-[#EAE0D2] flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                {isNewService ? 'Add Showroom Service' : 'Edit Showroom Service'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="w-9 h-9 flex items-center justify-center text-[#5C4E49] hover:text-[#3B0A14]"
                aria-label="Close service modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                    Availability Label
                  </label>
                  <input
                    type="text"
                    value={editingService.detail}
                    onChange={(e) =>
                      setEditingService({ ...editingService, detail: e.target.value })
                    }
                    className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">Icon</label>
                  <select
                    value={editingService.iconKey}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        iconKey: e.target.value as ServiceIconKey,
                      })
                    }
                    className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                  >
                    {SERVICE_ICON_CHOICES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingService.description}
                  onChange={(e) =>
                    setEditingService({ ...editingService, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#EAE0D2] bg-[#FAF7F2] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 border border-[#DDD1C0] bg-white text-[#5C4E49] text-[13px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold"
              >
                {isNewService ? 'Add Service' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MANUAL APPOINTMENT MODAL */}
      {isNewAppointmentOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1A050A]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsNewAppointmentOpen(false)}
        >
          <form
            onSubmit={handleCreateManualAppointment}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-[#EAE0D2] flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                Log Showroom Visit
              </h2>
              <button
                type="button"
                onClick={() => setIsNewAppointmentOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-[#5C4E49] hover:text-[#3B0A14]"
                aria-label="Close appointment modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Client Name
                </label>
                <input
                  type="text"
                  required
                  value={newAppt.name}
                  onChange={(e) => setNewAppt({ ...newAppt, name: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={newAppt.phone}
                  onChange={(e) => setNewAppt({ ...newAppt, phone: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={newAppt.preferredDate}
                  onChange={(e) => setNewAppt({ ...newAppt, preferredDate: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Service / Interest
                </label>
                <select
                  value={newAppt.interest}
                  onChange={(e) => setNewAppt({ ...newAppt, interest: e.target.value })}
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none bg-white"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.serviceOption}>
                      {s.serviceOption}
                    </option>
                  ))}
                  <option>22K Gold Jewellery &amp; Harams</option>
                  <option>Certified Diamond Jewellery</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                  Notes (Optional)
                </label>
                <input
                  type="text"
                  value={newAppt.notes}
                  onChange={(e) => setNewAppt({ ...newAppt, notes: e.target.value })}
                  placeholder="Preferred stylist, ring size, or request..."
                  className="w-full px-3 py-2 text-[14px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#EAE0D2] bg-[#FAF7F2] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsNewAppointmentOpen(false)}
                className="px-4 py-2 border border-[#DDD1C0] bg-white text-[#5C4E49] text-[13px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[13px] font-semibold"
              >
                Save Appointment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
