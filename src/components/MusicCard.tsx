import { useEffect, useRef, useState } from 'react';
import {
  ArrowSquareOut,
  BookmarkSimple,
  Eye,
  Star,
  VinylRecord,
} from '@phosphor-icons/react';
import type { MusicSite } from '../data/musicCatalog';

interface MusicCardProps {
  site: MusicSite;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onPreview: (site: MusicSite) => void;
}

const CAT_ACCENTS: Record<string, string> = {
  'Lossless & FLAC': '#34D399',
  'Streaming & Clients': '#E89B3C',
  'Anime & Game OST': '#F472B6',
  'Underground Radio': '#A78BFA',
  'Players & Hi-Fi Tools': '#60A5FA',
  'AI Stems & Production': '#FBBF24',
  'DJ Mixes & Live': '#FB7185',
  'Discovery & Trackers': '#2DD4BF',
};

export function MusicCard({ site, isSaved, onToggleSave, onPreview }: MusicCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: '180px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const accent = CAT_ACCENTS[site.category] ?? '#E89B3C';
  const proxyUrl = `/api/proxy?url=${encodeURIComponent(site.url)}`;

  return (
    <article
      ref={cardRef}
      className="hifi-card group flex flex-col overflow-hidden rounded-2xl"
    >
      {/* Live Website Interface Preview Window */}
      <div
        onClick={() => onPreview(site)}
        className="relative h-44 w-full cursor-pointer overflow-hidden border-b border-[#F3ECE1]/8 bg-[#100E0D]"
      >
        {/* Subtle vinyl sleeve fallback behind iframe */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${accent}1F 0%, #100E0D 72%)`,
          }}
        >
          <VinylRecord
            size={36}
            weight="duotone"
            style={{ color: accent }}
            className="opacity-75"
          />
          <span className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9589]">
            {site.host}
          </span>
        </div>

        {/* Static sandboxed live preview (zero JS redirects / zero console errors) */}
        {inView && (
          <iframe
            src={proxyUrl}
            title={`${site.name} live preview`}
            loading="lazy"
            sandbox=""
            onLoad={() => setIframeReady(true)}
            className={`pointer-events-none absolute left-0 top-0 h-[480px] w-[1280px] origin-top-left border-0 bg-white transition-opacity duration-300 ${
              iframeReady ? 'opacity-95 group-hover:opacity-100' : 'opacity-0'
            }`}
            style={{ transform: 'scale(0.305)' }}
          />
        )}

        {/* Top badges */}
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
          <span
            className="font-mono-tech rounded-md border border-black/40 bg-[#0D0C0B]/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider backdrop-blur-md"
            style={{ color: accent }}
          >
            {site.category}
          </span>

          {site.featured && (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#E89B3C]/40 bg-[#0D0C0B]/85 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#E89B3C] backdrop-blur-md">
              <Star size={11} weight="fill" />
              TOP PICK
            </span>
          )}
        </div>

        {/* Hover overlay CTA */}
        <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#0D0C0B]/85 via-transparent to-transparent p-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F3ECE1]/20 bg-[#141210]/90 px-2.5 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#F3ECE1] backdrop-blur-md">
            <Eye size={13} />
            Live Preview
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[15px] font-semibold text-[#F3ECE1] group-hover:text-[#E89B3C]">
                {site.name}
              </h3>
              <p className="font-mono-tech mt-0.5 truncate text-[11px] text-[#756E65]">
                {site.host}
              </p>
            </div>
            <button
              onClick={() => onToggleSave(site.id)}
              title={isSaved ? 'Remove bookmark' : 'Save to crate'}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
                isSaved
                  ? 'border-[#E89B3C]/50 bg-[#E89B3C]/15 text-[#E89B3C]'
                  : 'border-[#F3ECE1]/10 bg-[#1A1714] text-[#9E9589] hover:border-[#F3ECE1]/25 hover:text-[#F3ECE1]'
              }`}
            >
              <BookmarkSimple size={15} weight={isSaved ? 'fill' : 'regular'} />
            </button>
          </div>

          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#ABA296]">
            {site.description}
          </p>
        </div>

        <div className="mt-3.5">
          {/* Tags */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {site.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech rounded bg-[#F3ECE1]/6 px-1.5 py-0.5 text-[10px] text-[#B8AFA3]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 border-t border-[#F3ECE1]/8 pt-3">
            <button
              onClick={() => onPreview(site)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F3ECE1]/12 bg-[#1D1A17] px-3 py-2 text-xs font-medium text-[#E6DFD3] transition hover:border-[#E89B3C]/40 hover:bg-[#24201C]"
            >
              <Eye size={14} />
              Preview
            </button>
            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E89B3C] px-3 py-2 text-xs font-semibold text-[#0D0C0B] transition hover:bg-[#F3AC52]"
            >
              Visit
              <ArrowSquareOut size={14} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
