import { useState } from "react";
import { IMAGES } from "../../lib/assets";
import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon } from "../../components/common";
import {
  PROPERTY_COMMUTES,
  PROPERTY_SPECS,
  PROPERTY_VERIFICATIONS,
  type PropertyDetailProps,
} from "./data";

const PROPERTY_STILLS = [
  { label: "Living Room", image: IMAGES.interior },
  { label: "Dining Lounge", image: IMAGES.lounge },
  { label: "Sea Panorama", image: IMAGES.city },
] as const;

export function DesktopPropertyDetail({
  saved,
  toggle,
  onBack,
  onVideo,
  onEnquire,
}: PropertyDetailProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("altamount-property");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const heroImage = PROPERTY_STILLS[activePhotoIndex].image;

  return (
    <section className="rv-page">
      <div className="ios-card px-4 py-3 mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
          >
            <Icon name="back" size={14} />
            <span>Back</span>
          </button>
          <span className="text-[var(--text-tertiary)]">/</span>
          <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
            Altamount Road · Mumbai
          </span>
          <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 text-[var(--emerald)] text-[11px] font-bold inline-flex items-center gap-1">
            <Icon name="verified" size={13} />
            <span>Verified Resale</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShareFeedback('Shared "Sea-facing residence at Altamount"')}
            className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
          >
            <Icon name="share" size={15} />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => toggle("altamount-property")}
            aria-label={isSaved ? "Property Saved" : "Save Property"}
            title={isSaved ? "Property Saved" : "Save Property"}
            className={`rv-save-pill w-9 h-9 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={17} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[430px]">
        <div
          onClick={onVideo}
          className="lg:col-span-8 relative rounded-[var(--radius-xl)] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-lg)] cursor-pointer group"
        >
          <img
            src={heroImage}
            alt="Sea-facing Altamount apartment living room"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="rv-hero-scrim" />
          <span className="rv-badge-glass absolute top-5 left-5">
            {PROPERTY_STILLS[activePhotoIndex].label} · Tour Available
          </span>
          <button type="button" className="btn-ios-primary absolute bottom-6 left-6 !h-12 !px-6">
            <Icon name="play" size={21} />
            <span>Watch Home Tour</span>
          </button>
        </div>

        <div className="hidden lg:grid lg:col-span-4 grid-rows-2 gap-4">
          {PROPERTY_STILLS.slice(1).map((still, idx) => {
            const actualIndex = idx + 1;
            const selected = activePhotoIndex === actualIndex;
            return (
              <button
                key={still.label}
                type="button"
                onClick={() => setActivePhotoIndex(actualIndex)}
                className={`relative rounded-[var(--radius-lg)] overflow-hidden bg-black border-2 p-0 text-left cursor-pointer group transition ${
                  selected ? "border-[var(--accent)]" : "border-white/15"
                }`}
              >
                <img
                  src={still.image}
                  alt={still.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition" />
                <span className="rv-badge-glass absolute bottom-3 left-3 !text-[11px]">
                  {still.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 mt-7 items-start">
        <div className="xl:col-span-8 space-y-6">
          <GlassReveal className="ios-card p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="ios-eyebrow">Altamount Road · Mumbai</span>
                <h1 className="ios-section-title text-[32px] xl:text-[34px] mt-1">
                  Sea-facing residence at Altamount
                </h1>
                <p className="mt-1.5 ios-body tabular">
                  3 Bedroom · 2,180 sq ft carpet · 2 covered parking bays
                </p>
              </div>
              <div className="text-right">
                <span className="block ios-label">Asking Price</span>
                <strong className="font-extrabold text-[34px] tracking-[-0.03em] text-[var(--accent)] tabular">
                  ₹9.4 Cr
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mt-6 rv-stagger">
              {PROPERTY_SPECS.map(([label, val]) => (
                <div key={label} className="ios-stat">
                  <span className="block ios-label">{label}</span>
                  <strong className="block mt-0.5 text-[15px] font-bold text-[var(--text-primary)] tabular">
                    {val}
                  </strong>
                </div>
              ))}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-7">
            <span className="ios-eyebrow">About This Home</span>
            <h2 className="ios-section-title text-[26px] mt-1.5">
              A considered home with an uninterrupted horizon.
            </h2>
            <p className="mt-3 ios-body">
              Warm natural stone, generous proportions and a protected western sea outlook
              distinguish this privately held residence. Photographed and independently reviewed by
              the Realty Vids Secondary Desk.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-5">
              {PROPERTY_VERIFICATIONS.map((item) => (
                <span
                  key={item}
                  className="rv-badge-verified !normal-case !tracking-normal !text-[12px]"
                >
                  <Icon name="check" size={16} />
                  {item}
                </span>
              ))}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="ios-eyebrow">Location & Commute</span>
                <h2 className="ios-section-title text-[22px] mt-0.5">
                  Altamount Road · South Mumbai Core
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--emerald)] inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)] animate-pulse" />
                Coastal Road Ready
              </span>
            </div>

            <div className="mt-4 p-4 rounded-[4px] rv-glass-surface border border-[var(--border-strong)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-[4px] rv-accent-fill text-white grid place-items-center shadow-[var(--accent-glow)] shrink-0">
                  <Icon name="pin" size={20} />
                </span>
                <div>
                  <strong className="block text-[15px] font-extrabold text-[var(--text-primary)]">
                    Altamount Road, Cumballa Hill
                  </strong>
                  <span className="block text-[12px] text-[var(--text-secondary)]">
                    Quiet tree-lined residential enclave with direct Coastal Road & Sea Link access
                  </span>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[11.5px] font-bold">
                Prime SoBo Zone
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 rv-stagger">
              {PROPERTY_COMMUTES.map(([place, time], idx) => (
                <div
                  key={place}
                  className="ios-stat hover:border-[var(--accent-border)] transition"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-extrabold text-[var(--text-tertiary)] tabular">
                      0{idx + 1}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
                  </div>
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {place}
                  </strong>
                  <span className="block mt-0.5 text-[12.5px] font-extrabold text-[var(--accent)] tabular">
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full rv-accent-fill text-white font-bold grid place-items-center shrink-0">
                AM
              </div>
              <div>
                <strong className="block text-[15px] font-bold text-[var(--text-primary)]">
                  Owner represented by Aarav Mehta
                </strong>
                <small className="ios-meta">
                  Authority & identity verified · Updated 2 days ago
                </small>
              </div>
            </div>
            <button type="button" onClick={onEnquire} className="btn-ios-secondary">
              Contact Seller Desk
            </button>
          </GlassReveal>
        </div>

        <aside className="xl:col-span-4 sticky top-[calc(var(--preview-bar-h)+var(--topbar-h)+24px)] ios-card p-7 space-y-5">
          <div>
            <span className="ios-eyebrow">Private Resale</span>
            <h3 className="ios-section-title text-[24px] mt-1">Arrange a confidential viewing</h3>
            <p className="mt-2 ios-meta leading-relaxed">
              Receive the verified property dossier, society summary and private viewing slots.
            </p>
          </div>

          <div className="space-y-2.5">
            <button type="button" onClick={onEnquire} className="btn-ios-primary w-full">
              Request Viewing
            </button>
            <button
              type="button"
              onClick={() => toggle("altamount-property")}
              className={`rv-save-pill w-full min-h-[46px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-[14px] font-semibold rv-pressable ${
                isSaved ? "is-saved" : ""
              }`}
            >
              <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
              <span>{isSaved ? "Property Saved" : "Save Property"}</span>
            </button>
          </div>

          <p className="ios-caption text-center leading-relaxed">
            Exact building wing and residence number are shared upon owner confirmation.
          </p>
        </aside>
      </div>
    </section>
  );
}
