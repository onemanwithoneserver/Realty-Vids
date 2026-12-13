import { AnimatePresence, m } from "framer-motion";
import { Icon, Modern3DTabIcon, RV_EASE, RV_SPRING } from "../../../components/common";
import type { ProjectSectionConfig } from "../../../lib/project-config-store";
import {
  CustomFieldsStrip,
  getAmenityZoneVisual,
  getConnectivityVisual,
  getInitials,
  getOverviewPointers,
  getSection3DIcon,
  getSpecGlyph,
  parseMilestonePct,
  SectionGlyph,
  WalkthroughVideoCard,
  type ProjectSectionRendererProps,
} from "./data";

function MobileSectionShell({
  section,
  propertyType,
  badge,
  action,
  children,
}: {
  section: ProjectSectionConfig;
  propertyType?: string;
  badge?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <m.section
      id={`project-sec-${section.id}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.3, ease: RV_EASE }}
      className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4 space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-[8px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] grid place-items-center shrink-0">
            <Modern3DTabIcon
              name={getSection3DIcon(section.id, propertyType)}
              active
              size={19}
            />
          </span>
          <h2 className="text-[15.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
            {section.label}
          </h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0">
              {badge}
            </span>
          )}
          {action}
        </div>
      </div>
      {children}
    </m.section>
  );
}

function MobileSpecList({
  rows,
  emptyLabel,
  accentTileClass,
}: {
  rows: readonly { label: string; value: string }[];
  emptyLabel: string;
  accentTileClass: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="p-3.5 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-[12px] text-[var(--text-secondary)]">
        {emptyLabel}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-2.5">
      {rows.map((row, idx) => (
        <m.div
          key={row.label}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.2), ease: RV_EASE }}
          className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] flex items-start gap-2.5"
        >
          <span
            className={`w-8 h-8 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] grid place-items-center shrink-0 ${accentTileClass}`}
          >
            <SectionGlyph name={getSpecGlyph(row.label)} size={14} />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              {row.label}
            </span>
            <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)] leading-snug">
              {row.value}
            </strong>
          </div>
        </m.div>
      ))}
    </div>
  );
}

export function MobileProjectSectionRenderer({
  section,
  ctrl,
  onFeedback,
}: ProjectSectionRendererProps) {
  const { project, config } = ctrl;
  const customFields = ctrl.getFieldsForSection(section.id);

  switch (section.id) {
    case "overview": {
      const activePointers = getOverviewPointers(project, ctrl.overviewAudience);

      return (
        <MobileSectionShell section={section} badge={project.propertyTypeLabel}>
          <div className="pl-3 border-l-2 border-[#c81e32] text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {project.overview.summary}
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
              {(
                [
                  { id: "self-use", label: "For Self Use", glyph: "home" as const },
                  { id: "investor", label: "For Investors", glyph: "trend" as const },
                ] as const
              ).map((tab) => {
                const active = ctrl.overviewAudience === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => ctrl.setOverviewAudience(tab.id)}
                    className={`relative isolate h-8 rounded-full text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition bg-transparent border-0 ${
                      active ? "text-white" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId={`mobile-overview-audience-${project.id}`}
                        transition={RV_SPRING}
                        className={`absolute inset-0 z-0 rounded-full ${
                          tab.id === "investor" ? "bg-[#1e3a8a]" : "bg-[#c81e32]"
                        }`}
                      />
                    )}
                    <SectionGlyph name={tab.glyph} size={12} className="relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={ctrl.overviewAudience}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className="space-y-2"
              >
                {activePointers.map((item, idx) => (
                  <m.div
                    key={item}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04, ease: RV_EASE }}
                    className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] flex items-start gap-2.5 text-[12px] font-medium text-[var(--text-primary)]"
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] grid place-items-center shrink-0 mt-0.5 ${
                        ctrl.overviewAudience === "investor"
                          ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                          : "text-[#0d7a3e] dark:text-[#34d399]"
                      }`}
                    >
                      <Icon name="check" size={11} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </m.div>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </MobileSectionShell>
      );
    }

    case "pricing":
      return (
        <MobileSectionShell section={section} badge={project.pricePerSqFt}>
          <div className="space-y-2.5">
            {project.pricingTiers.map((tier, idx) => (
              <m.div
                key={tier.unitType}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.22, delay: idx * 0.05, ease: RV_EASE }}
                className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-7 h-7 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
                      <SectionGlyph name="home" size={13} />
                    </span>
                    <strong className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                      {tier.unitType}
                    </strong>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold inline-flex items-center gap-1 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>{tier.availability}</span>
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <strong className="text-[17px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {tier.priceRange}
                  </strong>
                  <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular">
                    {tier.pricePerSqFt}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)] text-[11.5px]">
                  <div className="p-2 rounded-[6px] bg-white dark:bg-white/[0.04]">
                    <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                      Carpet / Net
                    </span>
                    <strong className="font-bold text-[var(--text-primary)] tabular">
                      {tier.carpetArea}
                    </strong>
                  </div>
                  <div className="p-2 rounded-[6px] bg-white dark:bg-white/[0.04]">
                    <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                      Built-Up / Plot
                    </span>
                    <strong className="font-bold text-[var(--text-primary)] tabular">
                      {tier.superArea}
                    </strong>
                  </div>
                </div>
              </m.div>
            ))}
          </div>

          <div className="pt-1 space-y-2.5">
            <div className="flex items-center gap-1.5">
              <SectionGlyph name="clock" size={13} className="text-[#0d7a3e]" />
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Milestone Payment Schedule
              </h3>
            </div>
            <div className="space-y-2">
              {project.paymentPlan.map((mItem, idx) => {
                const pct = parseMilestonePct(mItem.percentage);
                return (
                  <div
                    key={mItem.stage}
                    className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-bold text-[var(--text-primary)]">
                        0{idx + 1}. {mItem.stage}
                      </span>
                      <strong className="text-[14px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular shrink-0">
                        {mItem.percentage}
                      </strong>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#e2e8f0] dark:bg-white/10 overflow-hidden">
                      <m.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.45, delay: idx * 0.06, ease: RV_EASE }}
                        style={{ width: `${pct}%`, originX: 0 }}
                        className="h-full rounded-full bg-[#c81e32]"
                      />
                    </div>
                    <span className="block text-[11px] text-[var(--text-tertiary)]">
                      {mItem.note}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "flat-specs":
      return (
        <MobileSectionShell section={section} propertyType={project.propertyType} badge="Specs">
          <MobileSpecList
            rows={project.flatSpecs}
            emptyLabel="Flat interior specifications apply when configured for apartment or multi-storey residential inventory."
            accentTileClass="text-[#1d4ed8] dark:text-[#60a5fa]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "villa-details":
      return (
        <MobileSectionShell section={section} propertyType={project.propertyType} badge="Villa">
          <MobileSpecList
            rows={project.villaDetails}
            emptyLabel="Villa architecture metrics apply to gated villas and bespoke independent residences."
            accentTileClass="text-[#0f766e] dark:text-[#2dd4bf]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "land-plot":
      return (
        <MobileSectionShell
          section={section}
          propertyType={project.propertyType}
          badge={
            project.propertyType === "farm-lands"
              ? "Farm & Soil"
              : project.propertyType === "plots"
                ? "Plot"
                : "Land"
          }
        >
          <MobileSpecList
            rows={project.landPlotDetails}
            emptyLabel="Land parcel, plot sizing, road width and soil parameters are configurable via Project Configuration."
            accentTileClass="text-[#15803d] dark:text-[#4ade80]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "commercial-details":
      return (
        <MobileSectionShell section={section} propertyType={project.propertyType} badge="Commercial">
          <MobileSpecList
            rows={project.commercialDetails}
            emptyLabel="Commercial floor plates, clear heights, loading docks and tenant lease specs apply to commercial, office, retail, and warehouse assets."
            accentTileClass="text-[#b45309] dark:text-[#fbbf24]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "amenities":
      return (
        <MobileSectionShell section={section} badge={`${project.amenities.length} Zones`}>
          <div className="space-y-3">
            {project.amenities.map((group) => {
              const vis = getAmenityZoneVisual(group.category);
              return (
                <div
                  key={group.category}
                  className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-[6px] grid place-items-center shrink-0 ${vis.badgeClass}`}
                      >
                        <SectionGlyph name={vis.glyph} size={13} />
                      </span>
                      <h3 className={`text-[11px] font-bold uppercase tracking-wider truncate ${vis.accentText}`}>
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-[var(--text-tertiary)]">
                      {group.items.length} items
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5"
                      >
                        <Icon
                          name="check"
                          size={10}
                          className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                        />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "legal-approvals":
      return (
        <MobileSectionShell section={section} badge="Verified">
          <div className="space-y-2.5">
            {project.legalApprovals.map((app) => (
              <div
                key={app.authority + app.code}
                className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-7 h-7 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0">
                      <SectionGlyph name="shield" size={14} />
                    </span>
                    <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                      {app.authority}
                    </strong>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold inline-flex items-center gap-1 shrink-0">
                    <Icon name="verified" size={10} />
                    <span>{app.status}</span>
                  </span>
                </div>
                <div className="px-2.5 py-1 rounded-[4px] bg-white dark:bg-white/[0.05] text-[11px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                  {app.code} · {app.validUntil}
                </div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-snug">{app.note}</p>
              </div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "floor-plans": {
      const selectedPlan =
        project.floorPlans.find((fp) => fp.id === ctrl.activeFloorPlanId) ?? project.floorPlans[0];
      return (
        <MobileSectionShell section={section} badge={`${project.floorPlans.length} Plans`}>
          <div className="-mx-1 px-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {project.floorPlans.map((fp) => {
              const active = selectedPlan?.id === fp.id;
              return (
                <button
                  key={fp.id}
                  type="button"
                  onClick={() => ctrl.setActiveFloorPlanId(fp.id)}
                  className={`relative isolate h-8 px-3.5 rounded-full text-[11.5px] font-bold shrink-0 whitespace-nowrap bg-transparent border ${
                    active
                      ? "border-transparent text-white"
                      : "border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.05] text-[var(--text-secondary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`mobile-floorplan-pill-${project.id}`}
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                  <span className="relative z-10">{fp.label}</span>
                </button>
              );
            })}
          </div>

          {selectedPlan && (
            <AnimatePresence mode="wait">
              <m.div
                key={selectedPlan.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className="space-y-3"
              >
                <div className="relative rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-slate-950 aspect-[16/10]">
                  <img
                    src={selectedPlan.image}
                    alt={selectedPlan.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[#11131a] text-[10px] font-bold">
                      {selectedPlan.facing}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        ctrl.setLightboxImage({
                          image: selectedPlan.image,
                          title: selectedPlan.label,
                          caption: `${selectedPlan.configuration} · ${selectedPlan.carpetArea}`,
                        })
                      }
                      className="h-7 px-2.5 rounded-full bg-white/95 text-[#11131a] text-[10px] font-bold inline-flex items-center gap-1"
                    >
                      <Icon name="expandFull" size={11} />
                      <span>Zoom</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
                      {selectedPlan.label}
                    </h3>
                    <span className="text-[11.5px] text-[var(--text-secondary)]">
                      {selectedPlan.configuration}
                    </span>
                  </div>
                  <strong className="text-[16px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {selectedPlan.price}
                  </strong>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                    <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                      Carpet / Net
                    </span>
                    <strong className="text-[12.5px] font-bold text-[var(--text-primary)] tabular">
                      {selectedPlan.carpetArea}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                    <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                      Built-Up / Plot
                    </span>
                    <strong className="text-[12.5px] font-bold text-[var(--text-primary)] tabular">
                      {selectedPlan.builtUpArea}
                    </strong>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {selectedPlan.dimensions.map((d) => (
                    <div
                      key={d.room}
                      className="px-2.5 py-2 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.03] flex items-center justify-between text-[12px]"
                    >
                      <span className="text-[var(--text-secondary)]">{d.room}</span>
                      <strong className="font-bold text-[var(--text-primary)] tabular">
                        {d.size}
                      </strong>
                    </div>
                  ))}
                </div>
              </m.div>
            </AnimatePresence>
          )}
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );
    }

    case "gallery": {
      const categories = ["All", "Exteriors", "Interiors", "Masterplan", "Site Progress"];
      const filtered = project.gallery
        .filter((g) => ctrl.galleryCategory === "All" || g.category === ctrl.galleryCategory)
        .slice(0, config.media.maxGalleryPhotos);
      return (
        <MobileSectionShell section={section} badge={`${filtered.length} Photos`}>
          <div className="-mx-1 px-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const active = ctrl.galleryCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => ctrl.setGalleryCategory(cat)}
                  className={`relative isolate h-7 px-3 rounded-full text-[11px] font-bold shrink-0 bg-transparent border ${
                    active
                      ? "border-transparent text-white"
                      : "border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.05] text-[var(--text-secondary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`mobile-gallery-cat-${project.id}`}
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  ctrl.setLightboxImage({
                    image: item.image,
                    title: item.title,
                    caption: item.caption,
                  })
                }
                className="text-left rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-slate-950 p-0 relative aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-slate-950/75 text-white">
                  <strong className="block text-[11px] font-bold truncate">{item.title}</strong>
                  <span className="block text-[9.5px] text-white/75">{item.category}</span>
                </div>
              </button>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );
    }

    case "videos":
      return (
        <MobileSectionShell section={section} badge={`${project.videos.length} Films`}>
          <div className="space-y-3">
            {project.videos.map((vid) => (
              <WalkthroughVideoCard key={vid.id} videoId={vid.id} vid={vid} ctrl={ctrl} />
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "documents":
      return (
        <MobileSectionShell section={section} badge="Audited">
          <div className="space-y-2.5">
            {project.documents.map((doc) => (
              <div
                key={doc.id}
                className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="w-9 h-9 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
                    <SectionGlyph name="document" size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] dark:text-[#ff7a85] text-[9.5px] font-bold shrink-0">
                        {doc.format}
                      </span>
                      <strong className="text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                        {doc.title}
                      </strong>
                    </div>
                    <span className="block mt-0.5 text-[10.5px] text-[var(--text-tertiary)]">
                      {doc.category} · {doc.size} · {doc.updatedAt}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => ctrl.setActiveDocument(doc)}
                    className="h-8 px-3 rounded-full bg-[#fff1f2] dark:bg-[#c81e32]/18 border border-[#c81e32]/30 text-[#c81e32] dark:text-[#ff7a85] text-[11px] font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Icon name="eye" size={12} />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onFeedback(`Downloading "${doc.title}" (${doc.size})`)}
                    className="h-8 px-3 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5"
                  >
                    <SectionGlyph name="download" size={12} />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "location":
      return (
        <MobileSectionShell section={section} badge={project.locationInfo.pincode}>
          <div className="space-y-3">
            <div className="relative rounded-[8px] overflow-hidden border border-[var(--border-subtle)] aspect-[16/9] bg-slate-950">
              <img
                src={project.locationInfo.mapImage}
                alt={project.locationInfo.microMarket}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-slate-950/30" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative inline-flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-[#c81e32]/45" />
                  <div className="relative px-3.5 py-1.5 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center gap-1.5">
                    <Icon name="pin" size={13} />
                    <span>{project.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-1">
              <span className="text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Project Address
              </span>
              <p className="text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                {project.locationInfo.address}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)]">
                <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                  Micro-Market
                </span>
                <strong className="text-[11.5px] font-bold text-[var(--text-primary)]">
                  {project.locationInfo.microMarket}
                </strong>
              </div>
              <div className="p-2.5 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)]">
                <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                  Coordinates
                </span>
                <strong className="text-[11px] font-bold text-[var(--text-primary)] tabular">
                  {project.locationInfo.coordinates}
                </strong>
              </div>
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "connectivity":
      return (
        <MobileSectionShell section={section} badge="Nearby">
          <div className="space-y-2">
            {project.connectivity.map((item) => {
              const vis = getConnectivityVisual(item.category);
              return (
                <div
                  key={item.name}
                  className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-[6px] grid place-items-center shrink-0 ${vis.badgeClass}`}
                    >
                      <SectionGlyph name={vis.glyph} size={14} />
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                        {item.name}
                      </strong>
                      <span className="block text-[10.5px] text-[var(--text-tertiary)]">
                        {item.category} · {item.distance}
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] shrink-0 tabular">
                    {item.duration}
                  </span>
                </div>
              );
            })}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "builder-architect":
      return (
        <MobileSectionShell section={section} badge="Credentials">
          <div className="space-y-3">
            <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[6px] bg-[#c81e32] text-white font-bold text-[12.5px] grid place-items-center shrink-0">
                  {getInitials(project.builderProfile.name)}
                </div>
                <div className="min-w-0">
                  <span className="text-[9.5px] font-bold uppercase text-[#c81e32] dark:text-[#ff7a85] block">
                    Developer · Est. {project.builderProfile.founded}
                  </span>
                  <h3 className="text-[14px] font-bold text-[var(--text-primary)] truncate">
                    {project.builderProfile.name}
                  </h3>
                </div>
              </div>
              <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                {project.builderProfile.bio}
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded-[6px] bg-white dark:bg-white/[0.04]">
                  <span className="text-[9.5px] uppercase text-[var(--text-tertiary)] block">
                    Delivered
                  </span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.builderProfile.deliveredArea}
                  </strong>
                </div>
                <div className="p-2 rounded-[6px] bg-white dark:bg-white/[0.04]">
                  <span className="text-[9.5px] uppercase text-[var(--text-tertiary)] block">
                    Track Record
                  </span>
                  <strong className="font-bold text-[#0d7a3e] dark:text-[#34d399]">
                    {project.builderProfile.onTimeRecord}
                  </strong>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[6px] bg-[#1e3a8a] text-white font-bold text-[12.5px] grid place-items-center shrink-0">
                  {getInitials(project.architectProfile.name)}
                </div>
                <div className="min-w-0">
                  <span className="text-[9.5px] font-bold uppercase text-[#1d4ed8] dark:text-[#60a5fa] block">
                    Lead Architect &amp; Studio
                  </span>
                  <h3 className="text-[14px] font-bold text-[var(--text-primary)] truncate">
                    {project.architectProfile.name}
                  </h3>
                </div>
              </div>
              <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                {project.architectProfile.bio}
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded-[6px] bg-white dark:bg-white/[0.04]">
                  <span className="text-[9.5px] uppercase text-[var(--text-tertiary)] block">
                    Studio
                  </span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.architectProfile.studio}
                  </strong>
                </div>
                <div className="p-2 rounded-[6px] bg-white dark:bg-white/[0.04]">
                  <span className="text-[9.5px] uppercase text-[var(--text-tertiary)] block">
                    Style
                  </span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.architectProfile.signatureStyle}
                  </strong>
                </div>
              </div>
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    case "investment-insights": {
      const ins = project.investmentInsights;
      const maxRate = Math.max(...ins.appreciationTrend.map((t) => t.rate), 1);
      return (
        <MobileSectionShell section={section} badge={`${ins.score}/100`}>
          <div className="grid grid-cols-2 gap-2">
            {[
              ["Estimated IRR", ins.estIrr],
              ["Yield Profile", ins.rentalYield],
              ["Comp Advantage", ins.compGap],
              ["Area Benchmark", ins.benchmarkRate],
            ].map(([k, v]) => (
              <div
                key={k}
                className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)]"
              >
                <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  {k}
                </span>
                <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)] tabular">
                  {v}
                </strong>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-3">
            <strong className="block text-[12px] font-bold text-[var(--text-primary)]">
              5-Year Micro-Market Price Trajectory
            </strong>
            <div className="grid grid-cols-5 gap-2 items-end h-28 pt-3">
              {ins.appreciationTrend.map((pt, idx) => {
                const heightPct = Math.max(24, Math.round((pt.rate / maxRate) * 100));
                const isLatest = idx === ins.appreciationTrend.length - 1;
                return (
                  <div key={pt.year} className="flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[9.5px] font-bold text-[var(--text-secondary)] tabular">
                      ₹{Math.round(pt.rate / 1000)}k
                    </span>
                    <m.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.42, delay: idx * 0.06, ease: RV_EASE }}
                      style={{ height: `${heightPct}%`, originY: 1 }}
                      className={`w-full max-w-[32px] rounded-t-[4px] ${
                        isLatest ? "bg-[#c81e32]" : "bg-[#1e3a8a]/75 dark:bg-[#60a5fa]/70"
                      }`}
                    />
                    <span className="text-[10px] font-bold text-[var(--text-tertiary)]">
                      {pt.year}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--border-subtle)]">
              {ins.verdict}
            </p>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );
    }

    case "related-projects":
      return (
        <MobileSectionShell
          section={section}
          action={
            <button
              type="button"
              onClick={ctrl.openRelatedVideos}
              className="group/explore inline-flex items-center gap-1 text-[11.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] bg-transparent border-0 p-0 shrink-0"
            >
              <span>Explore More</span>
              <span className="relative inline-flex items-center justify-center w-3.5 h-3.5">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-current transition-all duration-200 group-hover/explore:opacity-0 group-hover/explore:scale-50"
                />
                <Icon
                  name="arrow"
                  size={13}
                  className="absolute transition-all duration-200 opacity-0 -translate-x-1 group-hover/explore:opacity-100 group-hover/explore:translate-x-0"
                />
              </span>
            </button>
          }
        >
          <div className="space-y-3">
            {ctrl.relatedProjects.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => ctrl.selectProject(rel.id)}
                className="w-full text-left rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.035] p-0 flex items-stretch gap-3"
              >
                <div className="relative w-28 shrink-0 bg-slate-950">
                  <img
                    src={rel.thumbnail}
                    alt={rel.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-[4px] bg-white/95 text-[#11131a] text-[9px] font-bold">
                    {rel.propertyTypeLabel}
                  </span>
                </div>
                <div className="py-2.5 pr-3 min-w-0 flex-1 space-y-0.5">
                  <span className="block text-[10px] font-bold text-[#c81e32] dark:text-[#ff7a85] truncate">
                    {rel.location} · {rel.city}
                  </span>
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {rel.title}
                  </strong>
                  <div className="flex items-center justify-between gap-2 pt-1 text-[11.5px]">
                    <strong className="font-bold text-[var(--text-primary)] tabular">
                      {rel.price}
                    </strong>
                    <span className="text-[10.5px] text-[var(--text-tertiary)] truncate">
                      {rel.area}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </MobileSectionShell>
      );

    default:
      return (
        <MobileSectionShell section={section} propertyType={project.propertyType} badge="Custom">
          {customFields.length > 0 ? (
            <div className="space-y-2">
              {customFields.map((field) => (
                <div
                  key={field.id}
                  className="p-3 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
                >
                  <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    {field.label}
                  </span>
                  <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)]">
                    {project.customFieldValues[field.key] || field.defaultValue || "Configured"}
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-[var(--text-secondary)]">
              This custom section is live for {project.propertyTypeLabel} projects.
            </p>
          )}
        </MobileSectionShell>
      );
  }
}
