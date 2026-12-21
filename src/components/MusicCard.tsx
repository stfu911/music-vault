import { useState } from 'react';
import {
  ArrowSquareOut,
  BookmarkSimple,
  Eye,
  Star,
  VinylRecord,
  Waveform,
} from '@phosphor-icons/react';
import type { MusicSite } from '../data/musicCatalog';

interface MusicCardProps {
  site: MusicSite;
  index: number;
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

export function MusicCard({ site, index, isSaved, onToggleSave, onPreview }: MusicCardProps) {
  const [iconError, setIconError] = useState(false);

  const accent = CAT_ACCENTS[site.category] ?? '#E89B3C';
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(site.host)}&sz=128`;
  const staggerMs = Math.min((index % 12) * 28, 320);

  return (
    <article
      className="hifi-card card-reveal group flex flex-col overflow-hidden rounded-2xl"
      style={{ animationDelay: `${staggerMs}ms` }}
    >
      {/* Tactile Analog Studio Deck Header (Zero broken iframes, instant 60fps) */}
      <div
        onClick={() => onPreview(site)}
        className="relative flex h-36 w-full cursor-pointer flex-col justify-between overflow-hidden border-b border-[#F3ECE1]/8 p-3.5"
        style={{
          background: `radial-gradient(circle at 82% 20%, ${accent}24 0%, rgba(16,14,12,0.55) 62%, rgba(13,12,11,0.92) 100%)`,
        }}
      >
        {/* Subtle vinyl groove ring decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#F3ECE1]/8 opacity-40 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-45"
          style={{
            background:
              'repeating-radial-gradient(circle at center, transparent 0px, transparent 5px, rgba(243,236,225,0.04) 6px)',
          }}
        />

        {/* Top Row: Category + Top Pick */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-[#F3ECE1]/10 bg-[#0D0C0B]/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider backdrop-blur-md"
            style={{ color: accent }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
            {site.category}
          </span>

          {site.featured ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#E89B3C]/40 bg-[#0D0C0B]/80 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#E89B3C] backdrop-blur-md">
              <Star size={11} weight="fill" />
              TOP PICK
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#34D399]/25 bg-[#0D0C0B]/75 px-1.5 py-0.5 font-mono-tech text-[9px] font-medium text-[#34D399]">
              LIVE 200
            </span>
          )}
        </div>

        {/* Center/Bottom Deck Identity */}
        <div className="relative z-10 flex items-end justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F3ECE1]/14 bg-[#0D0C0B]/90 shadow-lg transition-transform duration-300 ease-out group-hover:scale-105">
              {!iconError ? (
                <img
                  src={faviconUrl}
                  alt=""
                  loading="lazy"
                  onError={() => setIconError(true)}
                  className="h-7 w-7 rounded object-contain"
                />
              ) : (
                <VinylRecord size={24} weight="duotone" style={{ color: accent }} />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-[15px] font-semibold text-[#F3ECE1] transition-colors group-hover:text-[#E89B3C]">
                {site.name}
              </h3>
              <p className="font-mono-tech truncate text-[11px] text-[#9E9589]">
                {site.host}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#F3ECE1]/14 bg-[#141210]/90 px-2 py-1 font-mono-tech text-[10px] font-medium text-[#E6DFD3] opacity-80 transition duration-200 group-hover:border-[#E89B3C]/50 group-hover:text-[#E89B3C] group-hover:opacity-100">
            <Waveform size={12} />
            Live
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="line-clamp-2 text-xs leading-relaxed text-[#B8AFA3]">
              {site.description}
            </p>
            <button
              onClick={() => onToggleSave(site.id)}
              title={isSaved ? 'Remove from crate' : 'Save to crate'}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition duration-200 active:scale-90 ${
                isSaved
                  ? 'border-[#E89B3C]/50 bg-[#E89B3C]/18 text-[#E89B3C]'
                  : 'border-[#F3ECE1]/10 bg-[#1A1714]/80 text-[#9E9589] hover:border-[#F3ECE1]/25 hover:text-[#F3ECE1]'
              }`}
            >
              <BookmarkSimple size={15} weight={isSaved ? 'fill' : 'regular'} />
            </button>
          </div>
        </div>

        <div className="mt-3.5">
          {/* Tags */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {site.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech rounded-md border border-[#F3ECE1]/6 bg-[#F3ECE1]/6 px-1.5 py-0.5 text-[10px] text-[#B8AFA3]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 border-t border-[#F3ECE1]/8 pt-3">
            <button
              onClick={() => onPreview(site)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F3ECE1]/12 bg-[#1D1A17]/90 px-3 py-2 text-xs font-medium text-[#E6DFD3] transition duration-200 hover:border-[#E89B3C]/45 hover:bg-[#26221D] active:scale-[0.98]"
            >
              <Eye size={14} />
              Preview
            </button>
            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E89B3C] px-3 py-2 text-xs font-semibold text-[#0D0C0B] transition duration-200 hover:bg-[#F3AC52] active:scale-[0.98]"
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
