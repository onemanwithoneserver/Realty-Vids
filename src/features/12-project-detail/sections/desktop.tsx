import { AnimatePresence, m } from "framer-motion";
import { Icon, Modern3DTabIcon, RV_EASE, RV_SPRING } from "../../../components/common";
import type { ProjectSectionConfig } from "../../../lib/project-config-store";
import {
  CustomFieldsStrip,
  getAmenityZoneVisual,
  getConnectivityVisual,
  getInitials,
  getOverviewPointers,
  getPricingColumnHeaders,
  getSection3DIcon,
  getSpecGlyph,
  parseMilestonePct,
  SectionGlyph,
  WalkthroughVideoCard,
  type ProjectSectionRendererProps,
} from "./data";

function DesktopSectionShell({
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.36, ease: RV_EASE }}
      className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-5 lg:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-[8px] bg-white dark:bg-white/[0.08] grid place-items-center shrink-0">
            <Modern3DTabIcon
              name={getSection3DIcon(section.id, propertyType)}
              active
              size={22}
            />
          </span>
          <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
            {section.label}
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {badge && (
            <span className="px-3 py-1 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0">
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

function DesktopSpecGrid({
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
      <div className="p-4 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-secondary)]">
        {emptyLabel}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {rows.map((row, idx) => (
        <m.div
          key={row.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.24, delay: Math.min(idx * 0.035, 0.24), ease: RV_EASE }}
          whileHover={{ y: -2 }}
          className="group p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#c81e32]/35 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] flex items-start gap-3 transition-all"
        >
          <span
            className={`w-9 h-9 rounded-[8px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] grid place-items-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${accentTileClass}`}
          >
            <SectionGlyph name={getSpecGlyph(row.label)} size={16} />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              {row.label}
            </span>
            <strong className="mt-0.5 block text-[13.5px] font-bold text-[var(--text-primary)] leading-snug">
              {row.value}
            </strong>
          </div>
        </m.div>
      ))}
    </div>
  );
}

export function DesktopProjectSectionRenderer({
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
        <DesktopSectionShell section={section} propertyType={project.propertyType} badge={project.propertyTypeLabel}>
          <div className="pl-4 border-l-2 border-[#c81e32] text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {project.overview.summary}
          </div>

          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center">
                  <SectionGlyph name="spark" size={13} />
                </span>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Key Highlights
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Highlight perspective"
                className="inline-flex items-center p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]"
              >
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
                      className={`relative isolate h-8 px-3.5 rounded-full text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition bg-transparent border-0 ${
                        active
                          ? "text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId={`desktop-overview-audience-${project.id}`}
                          transition={RV_SPRING}
                          className={`absolute inset-0 z-0 rounded-full shadow-xs ${
                            tab.id === "investor" ? "bg-[#1e3a8a]" : "bg-[#c81e32]"
                          }`}
                        />
                      )}
                      <SectionGlyph name={tab.glyph} size={13} className="relative z-10" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={ctrl.overviewAudience}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {activePointers.map((item, idx) => (
                  <m.div
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.045, ease: RV_EASE }}
                    whileHover={{ y: -2 }}
                    className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#c81e32]/30 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] flex items-start gap-3 transition-all"
                  >
                    <span
                      className={`w-6 h-6 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] grid place-items-center shrink-0 mt-0.5 ${
                        ctrl.overviewAudience === "investor"
                          ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                          : "text-[#0d7a3e] dark:text-[#34d399]"
                      }`}
                    >
                      <Icon name="check" size={12} />
                    </span>
                    <span className="text-[12.5px] font-medium text-[var(--text-primary)] leading-snug">
                      {item}
                    </span>
                  </m.div>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </DesktopSectionShell>
      );
    }

    case "pricing": {
      const priceHeaders = getPricingColumnHeaders(project.propertyType);
      return (
        <DesktopSectionShell section={section} badge={project.pricePerSqFt}>
          <div className="rounded-[8px] border border-[var(--border-subtle)] overflow-hidden">
            <div className="grid grid-cols-12 gap-3 px-4 py-2.5 bg-[#f8fafc] dark:bg-white/[0.04] border-b border-[var(--border-subtle)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              <span className="col-span-3">{priceHeaders[0]}</span>
              <span className="col-span-2">{priceHeaders[1]}</span>
              <span className="col-span-2">{priceHeaders[2]}</span>
              <span className="col-span-3">{priceHeaders[3]}</span>
              <span className="col-span-2 text-right">{priceHeaders[4]}</span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {project.pricingTiers.map((tier, idx) => (
                <m.div
                  key={tier.unitType}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.24, delay: idx * 0.05, ease: RV_EASE }}
                  whileHover={{ x: 2 }}
                  className="grid grid-cols-12 gap-3 items-center px-4 py-3.5 hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition-colors text-[13px]"
                >
                  <div className="col-span-3 flex items-center gap-2.5 min-w-0">
                    <span className="w-7 h-7 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
                      <SectionGlyph name="home" size={14} />
                    </span>
                    <strong className="font-bold text-[var(--text-primary)] truncate">
                      {tier.unitType}
                    </strong>
                  </div>
                  <span className="col-span-2 text-[var(--text-secondary)] font-medium tabular">
                    {tier.carpetArea}
                  </span>
                  <span className="col-span-2 text-[var(--text-secondary)] font-medium tabular">
                    {tier.superArea}
                  </span>
                  <div className="col-span-3">
                    <strong className="font-bold text-[#c81e32] dark:text-[#ff7a85] text-[14px] tabular block">
                      {tier.priceRange}
                    </strong>
                    <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                      {tier.pricePerSqFt}
                    </span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="px-2.5 py-1 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[11px] font-bold inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                      <span>{tier.availability}</span>
                    </span>
                  </div>
                </m.div>
              ))}
            </div>
          </div>

          <div className="pt-1 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center">
                <SectionGlyph name="clock" size={13} />
              </span>
              <h3 className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Milestone Payment Schedule
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {project.paymentPlan.map((mItem, idx) => {
                const pct = parseMilestonePct(mItem.percentage);
                return (
                  <m.div
                    key={mItem.stage}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.25, delay: idx * 0.06, ease: RV_EASE }}
                    whileHover={{ y: -3 }}
                    className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#c81e32]/40 hover:bg-white dark:hover:bg-white/[0.06] space-y-2 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10px] font-bold text-[var(--text-tertiary)]">
                        Step 0{idx + 1}
                      </span>
                      <strong className="text-[18px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                        {mItem.percentage}
                      </strong>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#e2e8f0] dark:bg-white/10 overflow-hidden">
                      <m.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.5, delay: idx * 0.08, ease: RV_EASE }}
                        style={{ width: `${pct}%`, originX: 0 }}
                        className="h-full rounded-full bg-[#c81e32]"
                      />
                    </div>
                    <div>
                      <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                        {mItem.stage}
                      </strong>
                      <span className="block text-[11px] text-[var(--text-tertiary)] mt-0.5">
                        {mItem.note}
                      </span>
                    </div>
                  </m.div>
                );
              })}
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );
    }

    case "flat-specs":
      return (
        <DesktopSectionShell section={section} propertyType={project.propertyType} badge="Residential Specs">
          <DesktopSpecGrid
            rows={project.flatSpecs}
            emptyLabel="Flat interior specifications apply when configured for apartment or multi-storey residential inventory."
            accentTileClass="text-[#1d4ed8] dark:text-[#60a5fa]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "villa-details":
      return (
        <DesktopSectionShell section={section} propertyType={project.propertyType} badge="Villa Architecture">
          <DesktopSpecGrid
            rows={project.villaDetails}
            emptyLabel="Villa architecture metrics apply to gated villas and bespoke independent residences."
            accentTileClass="text-[#0f766e] dark:text-[#2dd4bf]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "land-plot":
      return (
        <DesktopSectionShell
          section={section}
          propertyType={project.propertyType}
          badge={
            project.propertyType === "farm-lands"
              ? "Farm Land & Soil"
              : project.propertyType === "plots"
                ? "Plot & Layout"
                : "Land Parcel"
          }
        >
          <DesktopSpecGrid
            rows={project.landPlotDetails}
            emptyLabel="Land parcel, plot sizing, road width and soil parameters are configurable via Project Configuration."
            accentTileClass="text-[#15803d] dark:text-[#4ade80]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "commercial-details":
      return (
        <DesktopSectionShell section={section} propertyType={project.propertyType} badge="Commercial / Industrial">
          <DesktopSpecGrid
            rows={project.commercialDetails}
            emptyLabel="Commercial floor plates, clear heights, loading docks and tenant lease specs apply to commercial, office, retail, and warehouse assets."
            accentTileClass="text-[#b45309] dark:text-[#fbbf24]"
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "amenities":
      return (
        <DesktopSectionShell section={section} badge={`${project.amenities.length} Zones`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.amenities.map((group, idx) => {
              const vis = getAmenityZoneVisual(group.category);
              return (
                <m.div
                  key={group.category}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.28, delay: idx * 0.06, ease: RV_EASE }}
                  whileHover={{ y: -3 }}
                  className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#c81e32]/35 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] space-y-3 transition-all"
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-[8px] grid place-items-center shrink-0 ${vis.badgeClass}`}
                      >
                        <SectionGlyph name={vis.glyph} size={15} />
                      </span>
                      <h3 className={`text-[11.5px] font-bold uppercase tracking-wider truncate ${vis.accentText}`}>
                        {group.category}
                      </h3>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10px] font-bold text-[var(--text-tertiary)] shrink-0">
                      {group.items.length}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[12.5px] font-medium text-[var(--text-primary)]"
                      >
                        <span className="w-4.5 h-4.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0 mt-0.5">
                          <Icon name="check" size={10} />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </m.div>
              );
            })}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "legal-approvals":
      return (
        <DesktopSectionShell section={section} badge="Verified Compliance">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {project.legalApprovals.map((app, idx) => (
              <m.div
                key={app.authority + app.code}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: idx * 0.05, ease: RV_EASE }}
                whileHover={{ y: -2 }}
                className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#10b981]/45 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] space-y-2.5 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-[8px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0">
                      <SectionGlyph name="shield" size={15} />
                    </span>
                    <strong className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                      {app.authority}
                    </strong>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold inline-flex items-center gap-1 shrink-0">
                    <Icon name="verified" size={11} />
                    <span>{app.status}</span>
                  </span>
                </div>
                <div className="px-2.5 py-1.5 rounded-[6px] bg-white dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                  ID: {app.code} · {app.validUntil}
                </div>
                <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{app.note}</p>
              </m.div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "floor-plans": {
      const selectedPlan =
        project.floorPlans.find((fp) => fp.id === ctrl.activeFloorPlanId) ?? project.floorPlans[0];
      return (
        <DesktopSectionShell section={section} badge={`${project.floorPlans.length} Plans`}>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
            {project.floorPlans.map((fp) => {
              const active = selectedPlan?.id === fp.id;
              return (
                <button
                  key={fp.id}
                  type="button"
                  onClick={() => ctrl.setActiveFloorPlanId(fp.id)}
                  className={`relative isolate h-8 px-4 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition bg-transparent border-0 ${
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`desktop-floorplan-pill-${project.id}`}
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-xs"
                    />
                  )}
                  <SectionGlyph name="plans" size={13} className="relative z-10" />
                  <span className="relative z-10">{fp.label}</span>
                </button>
              );
            })}
          </div>

          {selectedPlan && (
            <AnimatePresence mode="wait">
              <m.div
                key={selectedPlan.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: RV_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
              >
                <div className="lg:col-span-6 group relative rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-slate-950 aspect-[16/10] shadow-[var(--shadow-sm)]">
                  <img
                    src={selectedPlan.image}
                    alt={selectedPlan.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#11131a] text-[11px] font-bold shadow-xs">
                      {selectedPlan.facing} · {selectedPlan.builtUpArea}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        ctrl.setLightboxImage({
                          image: selectedPlan.image,
                          title: selectedPlan.label,
                          caption: `${selectedPlan.configuration} · ${selectedPlan.carpetArea} (${selectedPlan.facing})`,
                        })
                      }
                      aria-label="Zoom floor plan"
                      className="h-8 px-3 rounded-full bg-white/95 hover:bg-[#c81e32] text-[#11131a] hover:text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-xs"
                    >
                      <Icon name="expandFull" size={13} />
                      <span>Zoom</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3.5">
                  <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--border-subtle)]">
                    <div>
                      <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                        {selectedPlan.label}
                      </h3>
                      <span className="text-[12px] text-[var(--text-secondary)]">
                        {selectedPlan.configuration}
                      </span>
                    </div>
                    <strong className="text-[18px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular shrink-0">
                      {selectedPlan.price}
                    </strong>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#1d4ed8] dark:text-[#60a5fa] grid place-items-center shrink-0">
                        <SectionGlyph name="ruler" size={14} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                          Carpet / Net
                        </span>
                        <strong className="text-[13px] font-bold text-[var(--text-primary)] tabular">
                          {selectedPlan.carpetArea}
                        </strong>
                      </div>
                    </div>
                    <div className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#6d28d9] dark:text-[#a78bfa] grid place-items-center shrink-0">
                        <SectionGlyph name="layers" size={14} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                          Built-Up / Plot
                        </span>
                        <strong className="text-[13px] font-bold text-[var(--text-primary)] tabular">
                          {selectedPlan.builtUpArea}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {selectedPlan.dimensions.map((d) => (
                      <div
                        key={d.room}
                        className="px-3 py-2 rounded-[6px] bg-[#f8fafc] dark:bg-white/[0.03] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.06] flex items-center justify-between text-[12.5px] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2 text-[var(--text-secondary)] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32]" />
                          <span>{d.room}</span>
                        </span>
                        <strong className="font-bold text-[var(--text-primary)] tabular">
                          {d.size}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          )}
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );
    }

    case "gallery": {
      const categories = ["All", "Exteriors", "Interiors", "Masterplan", "Site Progress"];
      const filtered = project.gallery
        .filter((g) => ctrl.galleryCategory === "All" || g.category === ctrl.galleryCategory)
        .slice(0, config.media.maxGalleryPhotos);
      return (
        <DesktopSectionShell section={section} badge={`${filtered.length} Photos`}>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
            {categories.map((cat) => {
              const active = ctrl.galleryCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => ctrl.setGalleryCategory(cat)}
                  className={`relative isolate h-7 px-3.5 rounded-full text-[11.5px] font-bold cursor-pointer transition bg-transparent border-0 ${
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`desktop-gallery-cat-${project.id}`}
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filtered.map((item, idx) => (
              <m.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24, delay: idx * 0.04, ease: RV_EASE }}
                whileHover={{ y: -3 }}
                onClick={() =>
                  ctrl.setLightboxImage({
                    image: item.image,
                    title: item.title,
                    caption: item.caption,
                  })
                }
                className="group text-left rounded-[8px] overflow-hidden border border-[var(--border-subtle)] hover:border-[#c81e32]/50 bg-slate-950 p-0 cursor-pointer relative aspect-[4/3] shadow-[var(--shadow-xs)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-[#11131a] grid place-items-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition duration-200 shadow-xs">
                  <Icon name="expandFull" size={12} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-slate-950/75 text-white">
                  <strong className="block text-[11.5px] font-bold truncate">{item.title}</strong>
                  <span className="block text-[10px] text-white/75">{item.category}</span>
                </div>
              </m.button>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );
    }

    case "videos":
      return (
        <DesktopSectionShell section={section} badge={`${project.videos.length} Films`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.videos.map((vid) => (
              <WalkthroughVideoCard key={vid.id} videoId={vid.id} vid={vid} ctrl={ctrl} />
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "documents":
      return (
        <DesktopSectionShell section={section} badge="Audited Vault">
          <div className="space-y-2.5">
            {project.documents.map((doc, idx) => (
              <m.div
                key={doc.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.22, delay: idx * 0.04, ease: RV_EASE }}
                whileHover={{ y: -1.5 }}
                className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#c81e32]/35 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] flex flex-wrap items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="w-10 h-10 rounded-[8px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
                    <SectionGlyph name="document" size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] dark:text-[#ff7a85] text-[10px] font-bold shrink-0">
                        {doc.format}
                      </span>
                      <strong className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                        {doc.title}
                      </strong>
                      {doc.verified && (
                        <Icon
                          name="verified"
                          size={13}
                          className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                        />
                      )}
                    </div>
                    <span className="block mt-0.5 text-[11px] text-[var(--text-tertiary)]">
                      {doc.category} · {doc.size} · Updated {doc.updatedAt}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => ctrl.setActiveDocument(doc)}
                    className="h-8 px-3.5 rounded-full bg-[#fff1f2] dark:bg-[#c81e32]/18 border border-[#c81e32]/30 hover:bg-[#c81e32] text-[#c81e32] hover:text-white dark:text-[#ff7a85] dark:hover:text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                  >
                    <Icon name="eye" size={13} />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onFeedback(`Downloading "${doc.title}" (${doc.size})`)}
                    className="h-8 px-3.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] hover:border-[#c81e32] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                  >
                    <SectionGlyph name="download" size={12} />
                    <span>Download</span>
                  </button>
                </div>
              </m.div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "location":
      return (
        <DesktopSectionShell section={section} badge={project.locationInfo.corridorTag}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-3">
              <div className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] flex items-start gap-3">
                <span className="w-9 h-9 rounded-[8px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
                  <SectionGlyph name="location" size={16} />
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Project Address
                  </span>
                  <p className="text-[13.5px] font-bold text-[var(--text-primary)] leading-snug mt-0.5">
                    {project.locationInfo.address}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    <SectionGlyph name="compass" size={12} />
                    <span>Micro-Market</span>
                  </span>
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                    {project.locationInfo.microMarket}
                  </strong>
                </div>
                <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    <SectionGlyph name="location" size={12} />
                    <span>PIN · GPS</span>
                  </span>
                  <strong className="block text-[12px] font-bold text-[var(--text-primary)] tabular">
                    {project.locationInfo.pincode} · {project.locationInfo.coordinates}
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-[8px] overflow-hidden border border-[var(--border-subtle)] min-h-[200px] bg-slate-950">
              <img
                src={project.locationInfo.mapImage}
                alt={project.locationInfo.microMarket}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-slate-950/30" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative inline-flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-[#c81e32]/45" />
                  <div className="relative px-4 py-2 rounded-full bg-[#c81e32] text-white text-[12px] font-bold shadow-[0_10px_24px_rgba(200,30,50,0.45)] inline-flex items-center gap-1.5">
                    <Icon name="pin" size={14} />
                    <span>{project.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "connectivity":
      return (
        <DesktopSectionShell section={section} badge="Drive & Walk Radius">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {project.connectivity.map((item, idx) => {
              const vis = getConnectivityVisual(item.category);
              return (
                <m.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.24, delay: idx * 0.04, ease: RV_EASE }}
                  whileHover={{ y: -2 }}
                  className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#2563eb]/35 hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] flex items-start gap-3 transition-all"
                >
                  <span
                    className={`w-9 h-9 rounded-[8px] grid place-items-center shrink-0 ${vis.badgeClass}`}
                  >
                    <SectionGlyph name={vis.glyph} size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                        {item.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] shrink-0 tabular">
                        {item.duration}
                      </span>
                    </div>
                    <strong className="block text-[13px] font-bold text-[var(--text-primary)] leading-snug mt-0.5">
                      {item.name}
                    </strong>
                    <span className="block text-[11px] text-[var(--text-tertiary)] mt-0.5">
                      {item.distance}
                    </span>
                  </div>
                </m.div>
              );
            })}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "builder-architect":
      return (
        <DesktopSectionShell section={section} badge="Credentials">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <m.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#c81e32]/35 space-y-3 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[8px] bg-[#c81e32] text-white font-bold text-[14px] grid place-items-center shrink-0">
                  {getInitials(project.builderProfile.name)}
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85]">
                    <SectionGlyph name="builder" size={11} />
                    <span>Developer · Est. {project.builderProfile.founded}</span>
                  </span>
                  <h3 className="text-[15.5px] font-bold text-[var(--text-primary)] truncate">
                    {project.builderProfile.name}
                  </h3>
                </div>
              </div>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                {project.builderProfile.bio}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1 text-[11.5px]">
                <div className="p-2.5 rounded-[6px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="text-[10px] font-bold uppercase text-[var(--text-tertiary)] block">
                    Delivered
                  </span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.builderProfile.deliveredArea}
                  </strong>
                </div>
                <div className="p-2.5 rounded-[6px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="text-[10px] font-bold uppercase text-[var(--text-tertiary)] block">
                    Track Record
                  </span>
                  <strong className="font-bold text-[#0d7a3e] dark:text-[#34d399]">
                    {project.builderProfile.onTimeRecord}
                  </strong>
                </div>
              </div>
            </m.div>

            <m.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:border-[#6d28d9]/35 space-y-3 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[8px] bg-[#1e3a8a] text-white font-bold text-[14px] grid place-items-center shrink-0">
                  {getInitials(project.architectProfile.name)}
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8] dark:text-[#60a5fa]">
                    <SectionGlyph name="award" size={11} />
                    <span>Lead Architect &amp; Studio</span>
                  </span>
                  <h3 className="text-[15.5px] font-bold text-[var(--text-primary)] truncate">
                    {project.architectProfile.name}
                  </h3>
                </div>
              </div>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                {project.architectProfile.bio}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1 text-[11.5px]">
                <div className="p-2.5 rounded-[6px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="text-[10px] font-bold uppercase text-[var(--text-tertiary)] block">
                    Studio · HQ
                  </span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.architectProfile.studio} ({project.architectProfile.headquarters})
                  </strong>
                </div>
                <div className="p-2.5 rounded-[6px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="text-[10px] font-bold uppercase text-[var(--text-tertiary)] block">
                    Signature Style
                  </span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.architectProfile.signatureStyle}
                  </strong>
                </div>
              </div>
            </m.div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    case "investment-insights": {
      const ins = project.investmentInsights;
      const maxRate = Math.max(...ins.appreciationTrend.map((t) => t.rate), 1);
      const kpis = [
        {
          label: "Estimated IRR",
          value: ins.estIrr,
          glyph: "trend" as const,
          tile: "bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#0d7a3e] dark:text-[#34d399]",
        },
        {
          label: "Yield Profile",
          value: ins.rentalYield,
          glyph: "pricing" as const,
          tile: "bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85]",
        },
        {
          label: "Comp Advantage",
          value: ins.compGap,
          glyph: "award" as const,
          tile: "bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#1d4ed8] dark:text-[#60a5fa]",
        },
        {
          label: "Area Benchmark",
          value: ins.benchmarkRate,
          glyph: "compass" as const,
          tile: "bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#6d28d9] dark:text-[#a78bfa]",
        },
      ];
      return (
        <DesktopSectionShell section={section} badge={`Desk Score ${ins.score}/100`}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {kpis.map((kpi, idx) => (
              <m.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.24, delay: idx * 0.05, ease: RV_EASE }}
                whileHover={{ y: -2 }}
                className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-sm)] space-y-2 transition-all"
              >
                <span className={`w-8 h-8 rounded-[6px] grid place-items-center ${kpi.tile}`}>
                  <SectionGlyph name={kpi.glyph} size={15} />
                </span>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    {kpi.label}
                  </span>
                  <strong className="mt-0.5 block text-[14px] font-bold text-[var(--text-primary)] tabular">
                    {kpi.value}
                  </strong>
                </div>
              </m.div>
            ))}
          </div>

          <div className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.035] border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <strong className="font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <SectionGlyph name="trend" size={14} className="text-[#c81e32]" />
                <span>5-Year Micro-Market Price Trajectory</span>
              </strong>
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-white/[0.07] border border-[var(--border-subtle)] text-[10.5px] font-bold text-[var(--text-tertiary)]">
                Audited Sub-Registrar Median
              </span>
            </div>
            <div className="grid grid-cols-5 gap-3 items-end h-36 pt-4">
              {ins.appreciationTrend.map((pt, idx) => {
                const heightPct = Math.max(24, Math.round((pt.rate / maxRate) * 100));
                const isLatest = idx === ins.appreciationTrend.length - 1;
                return (
                  <div key={pt.year} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span
                      className={`text-[10.5px] font-bold tabular ${
                        isLatest ? "text-[#c81e32] dark:text-[#ff7a85]" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      ₹{pt.rate.toLocaleString("en-IN")}
                    </span>
                    <m.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.48, delay: idx * 0.07, ease: RV_EASE }}
                      whileHover={{ scaleX: 1.08 }}
                      style={{ height: `${heightPct}%`, originY: 1 }}
                      className={`w-full max-w-[48px] rounded-t-[6px] transition-colors ${
                        isLatest
                          ? "bg-[#c81e32] shadow-[0_6px_16px_rgba(200,30,50,0.28)]"
                          : "bg-[#1e3a8a]/75 dark:bg-[#60a5fa]/70"
                      }`}
                    />
                    <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                      {pt.year}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="p-3 rounded-[6px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5">
              <SectionGlyph name="spark" size={14} className="text-[#c81e32] shrink-0 mt-0.5" />
              <span>{ins.verdict}</span>
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );
    }

    case "related-projects":
      return (
        <DesktopSectionShell
          section={section}
          action={
            <button
              type="button"
              onClick={ctrl.openRelatedVideos}
              className="group/explore inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] hover:underline bg-transparent border-0 p-0 cursor-pointer shrink-0"
            >
              <span>Explore More</span>
              <span className="relative inline-flex items-center justify-center w-4 h-4">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-current transition-all duration-200 group-hover/explore:opacity-0 group-hover/explore:scale-50"
                />
                <Icon
                  name="arrow"
                  size={14}
                  className="absolute transition-all duration-200 opacity-0 -translate-x-1.5 group-hover/explore:opacity-100 group-hover/explore:translate-x-0"
                />
              </span>
            </button>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ctrl.relatedProjects.map((rel, idx) => (
              <m.button
                key={rel.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.26, delay: idx * 0.06, ease: RV_EASE }}
                whileHover={{ y: -4 }}
                onClick={() => ctrl.selectProject(rel.id)}
                className="group text-left rounded-[8px] overflow-hidden border border-[var(--border-subtle)] hover:border-[#c81e32]/50 bg-[#f8fafc] dark:bg-white/[0.035] hover:bg-white dark:hover:bg-white/[0.06] hover:shadow-[var(--shadow-md)] p-0 cursor-pointer transition-all"
              >
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                  <img
                    src={rel.thumbnail}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[#11131a] text-[10px] font-bold shadow-xs">
                    {rel.propertyTypeLabel}
                  </span>
                </div>
                <div className="p-3.5 space-y-1.5">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] truncate max-w-full">
                    <Icon name="pin" size={11} className="shrink-0" />
                    <span className="truncate">
                      {rel.location} · {rel.city}
                    </span>
                  </span>
                  <strong className="block text-[14px] font-bold text-[var(--text-primary)] group-hover:text-[#c81e32] transition-colors truncate">
                    {rel.title}
                  </strong>
                  <div className="flex items-center justify-between text-[12px] pt-1.5 border-t border-[var(--border-subtle)]">
                    <strong className="font-bold text-[var(--text-primary)] tabular">
                      {rel.price}
                    </strong>
                    <span className="text-[11px] text-[var(--text-tertiary)]">{rel.area}</span>
                  </div>
                </div>
              </m.button>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </DesktopSectionShell>
      );

    default:
      return (
        <DesktopSectionShell section={section} propertyType={project.propertyType} badge="Custom Section">
          {customFields.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {customFields.map((field) => (
                <div
                  key={field.id}
                  className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-start gap-2.5"
                >
                  <span className="w-8 h-8 rounded-[6px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
                    <SectionGlyph name="spark" size={14} />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {field.label}
                    </span>
                    <strong className="mt-0.5 block text-[13.5px] font-bold text-[var(--text-primary)]">
                      {project.customFieldValues[field.key] || field.defaultValue || "Configured"}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[12.5px] text-[var(--text-secondary)]">
              This custom section is live for {project.propertyTypeLabel} projects. Add custom fields
              in Settings → Project Configuration to populate structured values here.
            </p>
          )}
        </DesktopSectionShell>
      );
  }
}
