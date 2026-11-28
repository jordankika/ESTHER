import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { ImagePlus, Pencil, RotateCcw, Save, X } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { Locale, SiteEditorTab, SiteOverrides, SitePillar } from '../types';

interface SiteEditorDrawerProps {
  isOpen: boolean;
  initialTab: SiteEditorTab;
  locale: Locale;
  t: UIStrings;
  overrides: SiteOverrides;
  onSave: (nextOverrides: SiteOverrides) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function SiteEditorDrawer({
  isOpen,
  initialTab,
  locale,
  t,
  overrides,
  onSave,
  onResetAll,
  onClose,
}: SiteEditorDrawerProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<SiteEditorTab>(initialTab);

  // Brand & Hero
  const [brandName, setBrandName] = useState(t.brandName);
  const [heroImage, setHeroImage] = useState(overrides.heroImage || '');
  const [heroKicker, setHeroKicker] = useState(t.hero.kicker);
  const [heroTitle, setHeroTitle] = useState(t.hero.title);
  const [heroSubtitle, setHeroSubtitle] = useState(t.hero.subtitle);
  const [heroPrimaryCta, setHeroPrimaryCta] = useState(t.hero.primaryCta);
  const [heroSecondaryCta, setHeroSecondaryCta] = useState(t.hero.secondaryCta);
  const [heroEditionLabel, setHeroEditionLabel] = useState(t.hero.editionLabel);
  const [heroEditionValue, setHeroEditionValue] = useState(t.hero.editionValue);
  const [heroFormatsLabel, setHeroFormatsLabel] = useState(t.hero.formatsLabel);
  const [heroFormatsValue, setHeroFormatsValue] = useState(t.hero.formatsValue);

  // Sections
  const [catalogHeading, setCatalogHeading] = useState(t.catalog.heading);
  const [catalogSubheading, setCatalogSubheading] = useState(t.catalog.subheading);
  const [libraryHeading, setLibraryHeading] = useState(t.library.heading);
  const [librarySubheading, setLibrarySubheading] = useState(t.library.subheading);
  const [studioHeading, setStudioHeading] = useState(t.studio.heading);
  const [studioSubheading, setStudioSubheading] = useState(t.studio.subheading);

  // Imprint
  const [imprintHeading, setImprintHeading] = useState(t.imprint.heading);
  const [imprintBody, setImprintBody] = useState(t.imprint.body);
  const [pillars, setPillars] = useState<SitePillar[]>(t.imprint.pillars);

  // Footer
  const [footerTagline, setFooterTagline] = useState(t.footer.tagline);
  const [footerCities, setFooterCities] = useState(t.footer.cities);
  const [footerRights, setFooterRights] = useState(t.footer.rights);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setBrandName(t.brandName);
    setHeroImage(overrides.heroImage || '');
    setHeroKicker(t.hero.kicker);
    setHeroTitle(t.hero.title);
    setHeroSubtitle(t.hero.subtitle);
    setHeroPrimaryCta(t.hero.primaryCta);
    setHeroSecondaryCta(t.hero.secondaryCta);
    setHeroEditionLabel(t.hero.editionLabel);
    setHeroEditionValue(t.hero.editionValue);
    setHeroFormatsLabel(t.hero.formatsLabel);
    setHeroFormatsValue(t.hero.formatsValue);
    setCatalogHeading(t.catalog.heading);
    setCatalogSubheading(t.catalog.subheading);
    setLibraryHeading(t.library.heading);
    setLibrarySubheading(t.library.subheading);
    setStudioHeading(t.studio.heading);
    setStudioSubheading(t.studio.subheading);
    setImprintHeading(t.imprint.heading);
    setImprintBody(t.imprint.body);
    setPillars(t.imprint.pillars.map((p) => ({ ...p })));
    setFooterTagline(t.footer.tagline);
    setFooterCities(t.footer.cities);
    setFooterRights(t.footer.rights);
  }, [isOpen, initialTab, t, overrides]);

  if (!isOpen) return null;

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setHeroImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePillarChange = (index: number, field: 'title' | 'text', value: string) => {
    setPillars((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: SiteOverrides = {
      ...overrides,
      brandName: brandName.trim() || t.brandName,
      heroImage: heroImage.trim() || undefined,
      locales: {
        ...overrides.locales,
        [locale]: {
          hero: {
            kicker: heroKicker,
            title: heroTitle,
            subtitle: heroSubtitle,
            primaryCta: heroPrimaryCta,
            secondaryCta: heroSecondaryCta,
            editionLabel: heroEditionLabel,
            editionValue: heroEditionValue,
            formatsLabel: heroFormatsLabel,
            formatsValue: heroFormatsValue,
          },
          catalog: {
            heading: catalogHeading,
            subheading: catalogSubheading,
          },
          library: {
            heading: libraryHeading,
            subheading: librarySubheading,
          },
          studio: {
            heading: studioHeading,
            subheading: studioSubheading,
          },
          imprint: {
            heading: imprintHeading,
            body: imprintBody,
            pillars,
          },
          footer: {
            tagline: footerTagline,
            cities: footerCities,
            rights: footerRights,
          },
        },
      },
    };
    onSave(next);
    onClose();
  };

  const tabs: Array<{ id: SiteEditorTab; label: string }> = [
    { id: 'brand-hero', label: t.siteEditor.tabs.brandHero },
    { id: 'sections', label: t.siteEditor.tabs.sections },
    { id: 'imprint', label: t.siteEditor.tabs.imprint },
    { id: 'footer', label: t.siteEditor.tabs.footer },
  ];

  const inputClass =
    'mt-1.5 w-full rounded-t border-b border-[var(--border-strong)] bg-[var(--bg-input)] px-3 py-2 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#f39c12] focus:outline-none sm:text-sm';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.siteEditor.title}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 flex h-full w-full max-w-[560px] flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[#f39c12]">
              <Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs uppercase">{locale.toUpperCase()}</span>
            </div>
            <h2 className="mt-1 font-serif text-xl font-semibold sm:text-2xl">
              {t.siteEditor.title}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {t.siteEditor.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.siteEditor.closeBtn}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[var(--border-hairline)] hover:border-[#f39c12] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#f39c12] text-[#121316]'
                  : 'border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
            {activeTab === 'brand-hero' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.brandNameLabel}
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.heroImageLabel}
                  </label>
                  <input
                    type="url"
                    value={heroImage}
                    onChange={(e) => setHeroImage(e.target.value)}
                    placeholder={t.siteEditor.heroImageUrlPlaceholder}
                    className={inputClass}
                  />
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[#f39c12] cursor-pointer"
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-[#f39c12]" aria-hidden="true" />
                      <span>{t.siteEditor.uploadImageBtn}</span>
                    </button>
                    {heroImage && (
                      <button
                        type="button"
                        onClick={() => setHeroImage('')}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.siteEditor.restoreImageBtn}</span>
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.heroKickerLabel}
                  </label>
                  <input
                    type="text"
                    value={heroKicker}
                    onChange={(e) => setHeroKicker(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.heroTitleLabel}
                  </label>
                  <input
                    type="text"
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.heroSubtitleLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.heroPrimaryCtaLabel}
                    </label>
                    <input
                      type="text"
                      value={heroPrimaryCta}
                      onChange={(e) => setHeroPrimaryCta(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.heroSecondaryCtaLabel}
                    </label>
                    <input
                      type="text"
                      value={heroSecondaryCta}
                      onChange={(e) => setHeroSecondaryCta(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.heroEditionLabelLabel}
                    </label>
                    <input
                      type="text"
                      value={heroEditionLabel}
                      onChange={(e) => setHeroEditionLabel(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.heroEditionValueLabel}
                    </label>
                    <input
                      type="text"
                      value={heroEditionValue}
                      onChange={(e) => setHeroEditionValue(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.heroFormatsLabelLabel}
                    </label>
                    <input
                      type="text"
                      value={heroFormatsLabel}
                      onChange={(e) => setHeroFormatsLabel(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.heroFormatsValueLabel}
                    </label>
                    <input
                      type="text"
                      value={heroFormatsValue}
                      onChange={(e) => setHeroFormatsValue(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'sections' && (
              <>
                <div className="space-y-4 border-b border-[var(--border-hairline)] pb-5">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.catalogHeadingLabel}
                    </label>
                    <input
                      type="text"
                      value={catalogHeading}
                      onChange={(e) => setCatalogHeading(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.catalogSubheadingLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={catalogSubheading}
                      onChange={(e) => setCatalogSubheading(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-4 border-b border-[var(--border-hairline)] pb-5">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.libraryHeadingLabel}
                    </label>
                    <input
                      type="text"
                      value={libraryHeading}
                      onChange={(e) => setLibraryHeading(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.librarySubheadingLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={librarySubheading}
                      onChange={(e) => setLibrarySubheading(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.studioHeadingLabel}
                    </label>
                    <input
                      type="text"
                      value={studioHeading}
                      onChange={(e) => setStudioHeading(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.siteEditor.studioSubheadingLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={studioSubheading}
                      onChange={(e) => setStudioSubheading(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'imprint' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.imprintHeadingLabel}
                  </label>
                  <input
                    type="text"
                    value={imprintHeading}
                    onChange={(e) => setImprintHeading(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.imprintBodyLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={imprintBody}
                    onChange={(e) => setImprintBody(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-4 pt-2">
                  {pillars.map((pillar, idx) => (
                    <div
                      key={pillar.index}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3"
                    >
                      <p className="font-mono text-xs font-semibold text-[var(--accent-ochre)]">
                        {pillar.index}.
                      </p>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                          {t.siteEditor.pillarTitleLabel}
                        </label>
                        <input
                          type="text"
                          value={pillar.title}
                          onChange={(e) =>
                            handlePillarChange(idx, 'title', e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                          {t.siteEditor.pillarTextLabel}
                        </label>
                        <textarea
                          rows={2}
                          value={pillar.text}
                          onChange={(e) =>
                            handlePillarChange(idx, 'text', e.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'footer' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.footerTaglineLabel}
                  </label>
                  <input
                    type="text"
                    value={footerTagline}
                    onChange={(e) => setFooterTagline(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.footerCitiesLabel}
                  </label>
                  <input
                    type="text"
                    value={footerCities}
                    onChange={(e) => setFooterCities(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.siteEditor.footerRightsLabel}
                  </label>
                  <input
                    type="text"
                    value={footerRights}
                    onChange={(e) => setFooterRights(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => {
                onResetAll();
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[var(--border-hairline)] px-3 py-2 text-xs font-semibold text-[var(--text-muted)] hover:border-[#f39c12] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.siteEditor.resetAllBtn}</span>
            </button>

            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#f39c12] px-5 py-2 text-xs font-semibold text-[#121316] transition-colors hover:bg-[#ffbe70] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.siteEditor.saveBtn}</span>
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}
