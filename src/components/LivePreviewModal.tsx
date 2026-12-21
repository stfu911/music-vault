import { useState } from 'react';
import { X, ArrowSquareOut, Globe, CircleNotch } from '@phosphor-icons/react';
import type { MusicSite } from '../data/musicCatalog';

interface LivePreviewModalProps {
  site: MusicSite | null;
  onClose: () => void;
}

export function LivePreviewModal({ site, onClose }: LivePreviewModalProps) {
  const [loaded, setLoaded] = useState(false);

  if (!site) return null;

  const proxyUrl = `/api/proxy?url=${encodeURIComponent(site.url)}`;

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
      onClick={onClose}
    >
      <div
        className="panel-in flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#F3ECE1]/16 bg-[#141210] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#F3ECE1]/10 bg-[#1A1714] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Globe size={18} className="shrink-0 text-[#E89B3C]" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-sm font-semibold text-[#F3ECE1]">
                  {site.name}
                </h3>
                <span className="hidden rounded bg-[#E89B3C]/15 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#E89B3C] sm:inline">
                  {site.category}
                </span>
              </div>
              <p className="font-mono-tech truncate text-[11px] text-[#9E9589]">
                {site.url}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#E89B3C] px-3 py-1.5 text-xs font-semibold text-[#0D0C0B] transition hover:bg-[#F3AC52] active:scale-95"
            >
              Open Direct
              <ArrowSquareOut size={14} weight="bold" />
            </a>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#F3ECE1]/12 bg-[#141210] text-[#D7CFC4] transition hover:border-[#E89B3C]/40 hover:text-[#F3ECE1]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#0D0C0B]">
          {!loaded && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#0D0C0B]">
              <CircleNotch size={26} className="animate-spin text-[#E89B3C]" />
              <span className="font-mono-tech text-xs text-[#9E9589]">
                Loading live interface preview…
              </span>
            </div>
          )}
          <iframe
            key={site.id}
            src={proxyUrl}
            title={site.name}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
