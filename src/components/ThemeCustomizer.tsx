import React, { useRef, useState } from 'react';
import {
  Check,
  Image as ImageIcon,
  Layout,
  Palette,
  RotateCcw,
  Type,
  Upload,
} from 'lucide-react';
import {
  ADMIN_IMAGE_OPTIONS,
  CollectionFilter,
  JEWELLERY_CATEGORIES,
  StoreInfo,
} from '../data/jewelleryData';
import {
  BODY_FONTS,
  ButtonStyle,
  CardStyle,
  DISPLAY_FONTS,
  HeadingScale,
  HeadingTracking,
  HeroAlign,
  RadiusStyle,
  SiteThemeConfig,
  THEME_PRESETS,
  buildThemeCssVars,
  resizeImageToDataUrl,
} from '../data/themeConfig';

interface ThemeCustomizerProps {
  theme: SiteThemeConfig;
  storeInfo: StoreInfo;
  onChangeTheme: (next: SiteThemeConfig) => void;
  onResetTheme: () => void;
  onPreviewFullSite: () => void;
}

type StudioSubTab = 'colors' | 'design' | 'images';

interface ColorFieldProps {
  label: string;
  hint: string;
  value: string;
  onChange: (val: string) => void;
}

const ColorField: React.FC<ColorFieldProps> = ({ label, hint, value, onChange }) => (
  <label className="flex items-center justify-between gap-3 p-3 bg-white border border-[#EAE0D2] hover:border-[#C5A059] transition-colors">
    <div className="min-w-0">
      <p className="text-[13px] font-medium text-[#1C1513] leading-tight">{label}</p>
      <p className="text-[11px] text-[#7B6B64] mt-0.5 truncate">{hint}</p>
    </div>
    <div className="flex items-center gap-2 shrink-0">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`${label} hex value`}
        className="w-[82px] px-2 py-1 text-[12px] font-mono border border-[#DDD1C0] text-[#1C1513] uppercase focus:border-[#3B0A14] focus:outline-none"
      />
      <input
        type="color"
        value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#3B0A14'}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`Pick ${label}`}
        className="w-9 h-9 border border-[#DDD1C0] bg-transparent cursor-pointer p-0.5"
      />
    </div>
  </label>
);

interface ImageUploadControlProps {
  label: string;
  currentUrl: string;
  allowClear?: boolean;
  maxWidth?: number;
  onChange: (url: string) => void;
  onError: (msg: string) => void;
}

const ImageUploadControl: React.FC<ImageUploadControlProps> = ({
  label,
  currentUrl,
  allowClear = false,
  maxWidth = 1400,
  onChange,
  onError,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onError('Please choose a PNG, JPG, or WebP image file.');
      return;
    }
    try {
      setUploading(true);
      const dataUrl = await resizeImageToDataUrl(file, maxWidth, 0.82);
      onChange(dataUrl);
    } catch {
      onError('Could not process that image. Please try another file.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="p-4 bg-white border border-[#EAE0D2] space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold text-[#3B0A14]">{label}</p>
          <p className="text-[11px] text-[#7B6B64]">Upload from device, paste URL, or pick preset</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="px-3 py-1.5 bg-[#3B0A14] text-[#FAF7F2] hover:bg-[#4A0E1B] text-[12px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5 text-[#F6E2A8]" />
            <span>{uploading ? 'Loading...' : 'Upload'}</span>
          </button>
          {allowClear && currentUrl && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="px-2.5 py-1.5 border border-[#DDD1C0] text-[#5C4E49] hover:text-[#3B0A14] text-[12px]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-24 h-16 shrink-0 bg-[#F4EFE6] border border-[#EAE0D2] overflow-hidden flex items-center justify-center">
          {currentUrl ? (
            <img
              src={currentUrl}
              alt={label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#CCA44F]" />
          )}
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <input
            type="text"
            value={currentUrl.startsWith('data:') ? '' : currentUrl}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              currentUrl.startsWith('data:')
                ? 'Uploaded image active (paste URL to replace)'
                : 'Or paste an image URL...'
            }
            className="w-full px-2.5 py-1.5 text-[12px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
          />
          <select
            value=""
            onChange={(e) => {
              if (e.target.value) onChange(e.target.value);
            }}
            aria-label={`Choose preset for ${label}`}
            className="w-full px-2.5 py-1.5 text-[12px] border border-[#DDD1C0] bg-white focus:border-[#3B0A14] focus:outline-none"
          >
            <option value="">Choose from showroom gallery...</option>
            {ADMIN_IMAGE_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.src}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({
  theme,
  storeInfo,
  onChangeTheme,
  onResetTheme,
  onPreviewFullSite,
}) => {
  const [subTab, setSubTab] = useState<StudioSubTab>('colors');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const patch = (partial: Partial<SiteThemeConfig>) => {
    onChangeTheme({ ...theme, ...partial });
  };

  const triggerError = (msg: string) => {
    setUploadError(msg);
    window.setTimeout(() => setUploadError(null), 3500);
  };

  const previewVars = buildThemeCssVars(theme);

  const SECTION_LABELS: { key: keyof SiteThemeConfig['sections']; label: string }[] = [
    { key: 'about', label: 'Heritage / About Us' },
    { key: 'categories', label: 'Shop by Category' },
    { key: 'collections', label: 'Featured Collections' },
    { key: 'trust', label: 'Why Choose Us (Trust)' },
    { key: 'services', label: 'Our Services' },
    { key: 'bridal', label: 'Bridal Campaign Banner' },
    { key: 'location', label: 'Store Location & Map' },
  ];

  return (
    <div className="space-y-5">
      {/* Studio Sub-navigation */}
      <div className="bg-white border border-[#EAE0D2] p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2] overflow-x-auto">
          {[
            { id: 'colors' as StudioSubTab, label: 'Colours & Presets', icon: Palette },
            { id: 'design' as StudioSubTab, label: 'Fonts & Design', icon: Type },
            { id: 'images' as StudioSubTab, label: 'Images & Content', icon: ImageIcon },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`px-3.5 py-2 text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                subTab === id
                  ? 'bg-[#3B0A14] text-[#FAF7F2]'
                  : 'text-[#5C4E49] hover:text-[#3B0A14]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {confirmReset ? (
            <>
              <button
                type="button"
                onClick={() => {
                  onResetTheme();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 bg-red-700 text-white text-[12px] font-semibold"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 text-[12px] text-[#6B5D56]"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3 py-1.5 border border-[#DDD1C0] text-[#5C4E49] hover:text-[#3B0A14] text-[12px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Style</span>
            </button>
          )}
        </div>
      </div>

      {uploadError && (
        <div className="px-4 py-2.5 bg-red-50 border border-red-200 text-red-800 text-[13px]">
          {uploadError}
        </div>
      )}

      {/* Split Editor + Live Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Active Controls */}
        <div className="xl:col-span-7 space-y-5">
          {subTab === 'colors' && (
            <>
              <div className="bg-white border border-[#EAE0D2] p-5">
                <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                  One-Click Luxury Palettes
                </h2>
                <p className="text-[12px] text-[#7B6B64] mt-0.5 mb-4">
                  Click any theme preset to restyle the entire website instantly.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const isActive =
                      theme.primaryColor.toLowerCase() ===
                        preset.colors.primaryColor.toLowerCase() &&
                      theme.accentColor.toLowerCase() === preset.colors.accentColor.toLowerCase();
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => patch(preset.colors)}
                        className={`p-3 text-left border transition-all ${
                          isActive
                            ? 'border-[#3B0A14] bg-[#FAF7F2]'
                            : 'border-[#EAE0D2] hover:border-[#C5A059] bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex -space-x-1">
                            {[
                              preset.colors.primaryColor,
                              preset.colors.accentColor,
                              preset.colors.accentLightColor,
                              preset.colors.surfaceColor,
                            ].map((c, idx) => (
                              <span
                                key={idx}
                                className="w-5 h-5 rounded-full border border-white shadow-xs"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                          {isActive && <Check className="w-4 h-4 text-[#3B0A14]" />}
                        </div>
                        <p className="text-[12px] font-semibold text-[#1C1513] leading-snug">
                          {preset.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white border border-[#EAE0D2] p-5 space-y-3">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                    Custom Brand Colours
                  </h2>
                  <p className="text-[12px] text-[#7B6B64] mt-0.5">
                    Fine-tune every colour shade across buttons, headings, banners, and backgrounds.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <ColorField
                    label="Primary Colour"
                    hint="Header, main buttons & headings"
                    value={theme.primaryColor}
                    onChange={(v) => patch({ primaryColor: v })}
                  />
                  <ColorField
                    label="Primary Dark"
                    hint="Footer & deep overlays"
                    value={theme.primaryDarkColor}
                    onChange={(v) => patch({ primaryDarkColor: v })}
                  />
                  <ColorField
                    label="Gold Accent"
                    hint="CTA buttons, borders & highlights"
                    value={theme.accentColor}
                    onChange={(v) => patch({ accentColor: v })}
                  />
                  <ColorField
                    label="Light Gold Text"
                    hint="Headlines on dark banners"
                    value={theme.accentLightColor}
                    onChange={(v) => patch({ accentLightColor: v })}
                  />
                  <ColorField
                    label="Gold Label Text"
                    hint="Kickers & metadata on light bg"
                    value={theme.accentTextColor}
                    onChange={(v) => patch({ accentTextColor: v })}
                  />
                  <ColorField
                    label="Main Background"
                    hint="Primary canvas background"
                    value={theme.backgroundColor}
                    onChange={(v) => patch({ backgroundColor: v })}
                  />
                  <ColorField
                    label="Cream Section Bg"
                    hint="Alternating soft sections"
                    value={theme.surfaceColor}
                    onChange={(v) => patch({ surfaceColor: v })}
                  />
                  <ColorField
                    label="Body Text"
                    hint="Descriptions & prices"
                    value={theme.textColor}
                    onChange={(v) => patch({ textColor: v })}
                  />
                </div>

                <div className="pt-3 border-t border-[#F0E8DC]">
                  <div className="flex items-center justify-between text-[12px] mb-2">
                    <span className="font-semibold text-[#3B0A14]">
                      Hero Banner Overlay Darkness
                    </span>
                    <span className="font-mono tabular-nums text-[#7B6B64]">
                      {theme.heroOverlayOpacity}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={98}
                    value={theme.heroOverlayOpacity}
                    onChange={(e) => patch({ heroOverlayOpacity: Number(e.target.value) })}
                    className="w-full accent-[#3B0A14]"
                  />
                </div>
              </div>
            </>
          )}

          {subTab === 'design' && (
            <>
              <div className="bg-white border border-[#EAE0D2] p-5 space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                    Typography &amp; Fonts
                  </h2>
                  <p className="text-[12px] text-[#7B6B64] mt-0.5">
                    Pick a heading font and body font for your brand personality.
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">
                    Heading / Display Font
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {DISPLAY_FONTS.map((f) => {
                      const active = theme.displayFont === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => patch({ displayFont: f.id })}
                          className={`p-3 text-left border transition-colors ${
                            active
                              ? 'border-[#3B0A14] bg-[#FAF7F2]'
                              : 'border-[#EAE0D2] hover:border-[#C5A059] bg-white'
                          }`}
                        >
                          <p
                            className="text-[20px] font-semibold text-[#3B0A14] leading-tight"
                            style={{ fontFamily: `"${f.id}", Georgia, serif` }}
                          >
                            {f.label}
                          </p>
                          <p className="text-[11px] text-[#7B6B64] mt-0.5">{f.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Body &amp; UI Font</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {BODY_FONTS.map((f) => {
                      const active = theme.bodyFont === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => patch({ bodyFont: f.id })}
                          className={`p-2.5 text-left border transition-colors ${
                            active
                              ? 'border-[#3B0A14] bg-[#FAF7F2]'
                              : 'border-[#EAE0D2] hover:border-[#C5A059] bg-white'
                          }`}
                        >
                          <p
                            className="text-[14px] font-semibold text-[#1C1513]"
                            style={{ fontFamily: `"${f.id}", sans-serif` }}
                          >
                            {f.label}
                          </p>
                          <p className="text-[11px] text-[#7B6B64]">{f.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F0E8DC]">
                  <div>
                    <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Heading Size</p>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2]">
                      {(['compact', 'normal', 'large'] as HeadingScale[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => patch({ headingScale: s })}
                          className={`py-1.5 text-[12px] font-medium capitalize ${
                            theme.headingScale === s
                              ? 'bg-[#3B0A14] text-[#FAF7F2]'
                              : 'text-[#5C4E49]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Letter Spacing</p>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2]">
                      {(['tight', 'normal', 'wide'] as HeadingTracking[]).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => patch({ headingTracking: t })}
                          className={`py-1.5 text-[12px] font-medium capitalize ${
                            theme.headingTracking === t
                              ? 'bg-[#3B0A14] text-[#FAF7F2]'
                              : 'text-[#5C4E49]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#EAE0D2] p-5 space-y-5">
                <div className="flex items-center gap-2">
                  <Layout className="w-4 h-4 text-[#B8913D]" />
                  <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                    Layout &amp; Card Design
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Corner Shape</p>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2]">
                      {(['sharp', 'soft', 'rounded'] as RadiusStyle[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => patch({ radiusStyle: r })}
                          className={`py-1.5 text-[12px] font-medium capitalize ${
                            theme.radiusStyle === r
                              ? 'bg-[#3B0A14] text-[#FAF7F2]'
                              : 'text-[#5C4E49]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Card Style</p>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2]">
                      {(['bordered', 'elevated', 'minimal'] as CardStyle[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => patch({ cardStyle: c })}
                          className={`py-1.5 text-[12px] font-medium capitalize ${
                            theme.cardStyle === c
                              ? 'bg-[#3B0A14] text-[#FAF7F2]'
                              : 'text-[#5C4E49]'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Hero Alignment</p>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2]">
                      {(['left', 'center'] as HeroAlign[]).map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => patch({ heroAlign: a })}
                          className={`py-1.5 text-[12px] font-medium capitalize ${
                            theme.heroAlign === a
                              ? 'bg-[#3B0A14] text-[#FAF7F2]'
                              : 'text-[#5C4E49]'
                          }`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold text-[#3B0A14] mb-2">Primary Buttons</p>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-[#FAF7F2] border border-[#EAE0D2]">
                      {(['solid', 'outline'] as ButtonStyle[]).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => patch({ buttonStyle: b })}
                          className={`py-1.5 text-[12px] font-medium capitalize ${
                            theme.buttonStyle === b
                              ? 'bg-[#3B0A14] text-[#FAF7F2]'
                              : 'text-[#5C4E49]'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F0E8DC]">
                  <p className="text-[12px] font-semibold text-[#3B0A14] mb-2.5">
                    Homepage Section Visibility
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SECTION_LABELS.map(({ key, label }) => {
                      const visible = theme.sections[key];
                      return (
                        <label
                          key={key}
                          className="flex items-center justify-between px-3 py-2 border border-[#EAE0D2] cursor-pointer hover:bg-[#FAF7F2]"
                        >
                          <span className="text-[13px] text-[#1C1513]">{label}</span>
                          <input
                            type="checkbox"
                            checked={visible}
                            onChange={(e) =>
                              patch({
                                sections: { ...theme.sections, [key]: e.target.checked },
                              })
                            }
                            className="w-4 h-4 accent-[#3B0A14]"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {subTab === 'images' && (
            <div className="space-y-5">
              <ImageUploadControl
                label="Brand Logo (Header & Footer)"
                currentUrl={theme.customLogoUrl}
                allowClear
                maxWidth={600}
                onChange={(url) => patch({ customLogoUrl: url })}
                onError={triggerError}
              />

              <div className="space-y-3 bg-white border border-[#EAE0D2] p-5">
                <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                  Hero Banner &amp; Headlines
                </h2>
                <ImageUploadControl
                  label="Hero Background Image"
                  currentUrl={theme.heroImageUrl}
                  onChange={(url) => patch({ heroImageUrl: url })}
                  onError={triggerError}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Eyebrow Text
                    </label>
                    <input
                      type="text"
                      value={theme.heroEyebrow}
                      onChange={(e) => patch({ heroEyebrow: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Primary Button Label
                    </label>
                    <input
                      type="text"
                      value={theme.heroPrimaryBtn}
                      onChange={(e) => patch({ heroPrimaryBtn: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Main Hero Heading
                    </label>
                    <input
                      type="text"
                      value={theme.heroHeading}
                      onChange={(e) => patch({ heroHeading: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Subheading
                    </label>
                    <input
                      type="text"
                      value={theme.heroSubheading}
                      onChange={(e) => patch({ heroSubheading: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={theme.heroDescription}
                      onChange={(e) => patch({ heroDescription: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 bg-white border border-[#EAE0D2] p-5">
                <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                  Bridal Jewellery Banner
                </h2>
                <ImageUploadControl
                  label="Bridal Banner Image"
                  currentUrl={theme.bridalImageUrl}
                  onChange={(url) => patch({ bridalImageUrl: url })}
                  onError={triggerError}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Bridal Heading
                    </label>
                    <input
                      type="text"
                      value={theme.bridalHeading}
                      onChange={(e) => patch({ bridalHeading: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#3B0A14] mb-1">
                      Bridal Description
                    </label>
                    <textarea
                      rows={2}
                      value={theme.bridalDescription}
                      onChange={(e) => patch({ bridalDescription: e.target.value })}
                      className="w-full px-3 py-2 text-[13px] border border-[#DDD1C0] focus:border-[#3B0A14] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#EAE0D2] p-5 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#3B0A14]">
                  Category Card Images
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {JEWELLERY_CATEGORIES.map((cat) => (
                    <ImageUploadControl
                      key={cat.id}
                      label={cat.name}
                      maxWidth={900}
                      currentUrl={theme.categoryImages[cat.id] || cat.image}
                      onChange={(url) =>
                        patch({
                          categoryImages: {
                            ...theme.categoryImages,
                            [cat.id as Exclude<CollectionFilter, 'all'>]: url,
                          },
                        })
                      }
                      onError={triggerError}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Sticky Live Preview Card */}
        <div className="xl:col-span-5 xl:sticky xl:top-24">
          <div className="bg-white border border-[#EAE0D2] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#EAE0D2] flex items-center justify-between bg-[#FAF7F2]">
              <span className="text-[12px] font-semibold text-[#3B0A14]">
                Live Website Preview
              </span>
              <button
                type="button"
                onClick={onPreviewFullSite}
                className="text-[12px] font-semibold text-[#B8913D] hover:text-[#3B0A14]"
              >
                Open Full Site
              </button>
            </div>

            <div
              className="storefront-root overflow-hidden"
              style={previewVars}
              data-card-style={theme.cardStyle}
              data-button-style={theme.buttonStyle}
            >
              {/* Mini Header */}
              <div
                className="px-4 py-2.5 flex items-center justify-between border-b border-white/10"
                style={{ backgroundColor: theme.primaryColor }}
              >
                {theme.customLogoUrl ? (
                  <img
                    src={theme.customLogoUrl}
                    alt="Preview Logo"
                    className="h-6 w-auto max-w-[110px] object-contain"
                  />
                ) : (
                  <span
                    className="text-[13px] font-semibold tracking-[0.14em] uppercase"
                    style={{
                      fontFamily: `"${theme.displayFont}", serif`,
                      color: '#FAF7F2',
                    }}
                  >
                    {storeInfo.businessName.split(' ')[0]}
                  </span>
                )}
                <span
                  className="text-[10px] font-semibold px-2.5 py-1 site-btn"
                  style={{
                    backgroundColor: theme.accentColor,
                    color: theme.primaryDarkColor,
                  }}
                >
                  {theme.heroPrimaryBtn}
                </span>
              </div>

              {/* Mini Hero */}
              <div
                className="relative min-h-[210px] flex items-center p-5 overflow-hidden"
                style={{ backgroundColor: theme.primaryDarkColor }}
              >
                <img
                  src={theme.heroImageUrl}
                  alt="Hero preview"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-[75%_25%]"
                />
                <div className="absolute inset-0 storefront-hero-scrim" />
                <div
                  className={`relative z-10 max-w-[260px] ${
                    theme.heroAlign === 'center' ? 'mx-auto text-center' : ''
                  }`}
                >
                  <p
                    className="text-[9px] font-medium tracking-[0.16em] uppercase"
                    style={{ color: theme.accentLightColor }}
                  >
                    {theme.heroEyebrow}
                  </p>
                  <p
                    className="mt-1.5 font-semibold leading-[1.06]"
                    style={{
                      fontFamily: `"${theme.displayFont}", serif`,
                      color: theme.accentLightColor,
                      fontSize:
                        theme.headingScale === 'large'
                          ? '28px'
                          : theme.headingScale === 'compact'
                          ? '21px'
                          : '25px',
                      letterSpacing:
                        theme.headingTracking === 'wide'
                          ? '0.07em'
                          : theme.headingTracking === 'tight'
                          ? '-0.01em'
                          : '0.02em',
                    }}
                  >
                    {theme.heroHeading}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#FAF7F2]/85 line-clamp-2">
                    {theme.heroSubheading}
                  </p>
                  <div
                    className={`mt-3 flex gap-2 ${
                      theme.heroAlign === 'center' ? 'justify-center' : ''
                    }`}
                  >
                    <span
                      className="site-btn site-btn-primary px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: theme.accentColor,
                        color: theme.primaryDarkColor,
                      }}
                    >
                      {theme.heroPrimaryBtn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mini Collection Surface */}
              <div className="p-4" style={{ backgroundColor: theme.surfaceColor }}>
                <div className="text-center mb-3">
                  <p
                    className="text-[9px] font-semibold tracking-[0.14em] uppercase"
                    style={{ color: theme.accentTextColor }}
                  >
                    Curated Worlds
                  </p>
                  <p
                    className="text-[19px] font-semibold"
                    style={{
                      fontFamily: `"${theme.displayFont}", serif`,
                      color: theme.primaryColor,
                    }}
                  >
                    Our Exclusive Collections
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {JEWELLERY_CATEGORIES.slice(0, 2).map((cat) => (
                    <div
                      key={cat.id}
                      className="site-card overflow-hidden p-2"
                      style={{ backgroundColor: theme.backgroundColor }}
                    >
                      <div className="aspect-[4/3] overflow-hidden site-media bg-[#F4EFE6]">
                        <img
                          src={theme.categoryImages[cat.id] || cat.image}
                          alt={cat.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p
                        className="mt-2 text-[9px] uppercase tracking-wider font-medium"
                        style={{ color: theme.accentTextColor }}
                      >
                        {cat.countLabel}
                      </p>
                      <p
                        className="text-[13px] font-semibold leading-tight"
                        style={{
                          fontFamily: `"${theme.displayFont}", serif`,
                          color: theme.primaryColor,
                        }}
                      >
                        {cat.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
