import { useMemo, useRef, useState } from 'react';
import {
  MagnifyingGlass,
  SlidersHorizontal,
  BookmarkSimple,
  Star,
  VinylRecord,
  Waveform,
  Disc,
  Headphones,
  Radio,
  Sparkle,
  SpeakerHigh,
  SpeakerSlash,
  Play,
  Pause,
  X,
} from '@phosphor-icons/react';
import {
  MUSIC_CATALOG,
  MUSIC_CATEGORIES,
  type MusicCategory,
  type MusicSite,
} from './data/musicCatalog';
import { MusicCard } from './components/MusicCard';
import { LivePreviewModal } from './components/LivePreviewModal';
import { VinylRadioDock } from './components/VinylRadioDock';
import { HifiSetupDrawer } from './components/HifiSetupDrawer';
import { VaultLockGate } from './components/VaultLockGate';

const UNLOCK_KEY = 'music_vault_unlocked_v1';
const SAVED_KEY = 'music_vault_saved_v1';

interface VibePreset {
  id: string;
  label: string;
  hint: string;
  category?: MusicCategory;
  query?: string;
}

const VIBE_PRESETS: VibePreset[] = [
  {
    id: 'flac',
    label: '24-bit FLAC & Soulseek',
    hint: 'Lossless Qobuz/Tidal rippers & P2P',
    category: 'Lossless & FLAC',
  },
  {
    id: 'ost',
    label: 'Anime & Game OSTs',
    hint: 'KHInsider, VGMdb & Japanese scores',
    category: 'Anime & Game OST',
  },
  {
    id: 'radio',
    label: 'Underground Radio',
    hint: 'Synthwave, vaporwave & global FM',
    category: 'Underground Radio',
  },
  {
    id: 'stems',
    label: 'AI Stems & Audio Lab',
    hint: 'Vocal removers, DAWs & synths',
    category: 'AI Stems & Production',
  },
  {
    id: 'clients',
    label: 'Ad-Free Clients',
    hint: 'Spotify mods, YT Music & open players',
    category: 'Streaming & Clients',
  },
];

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(UNLOCK_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MusicCategory | 'All'>('All');
  const [onlyTopPicks, setOnlyTopPicks] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [previewSite, setPreviewSite] = useState<MusicSite | null>(null);
  const [setupOpen, setSetupOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(36);
  const [bgMuted, setBgMuted] = useState(true);
  const [videoPaused, setVideoPaused] = useState(false);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleBgAudio = () => {
    const vid = bgVideoRef.current;
    const nextMuted = !bgMuted;
    setBgMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
      if (!nextMuted && vid.paused) {
        void vid.play();
        setVideoPaused(false);
      }
    }
  };

  const toggleBgVideo = () => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  const handleUnlock = () => {
    try {
      localStorage.setItem(UNLOCK_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setUnlocked(true);
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: MUSIC_CATALOG.length };
    for (const s of MUSIC_CATALOG) {
      map[s.category] = (map[s.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MUSIC_CATALOG.filter((site) => {
      if (selectedCategory !== 'All' && site.category !== selectedCategory) return false;
      if (onlyTopPicks && !site.featured) return false;
      if (onlySaved && !savedIds.includes(site.id)) return false;
      if (q) {
        const hay = `${site.name} ${site.host} ${site.category} ${site.sub} ${site.description} ${site.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, selectedCategory, onlyTopPicks, onlySaved, savedIds]);

  const displayed = filtered.slice(0, visibleCount);
  const topPickCount = useMemo(
    () => MUSIC_CATALOG.filter((s) => s.featured).length,
    []
  );

  const bgLayer = (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0D0C0B]">
      <video
        ref={bgVideoRef}
        src="/bg-music.mp4"
        autoPlay
        loop
        playsInline
        muted={bgMuted}
        className="h-full w-full object-cover opacity-55"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(13,12,11,0.72) 0%, rgba(13,12,11,0.58) 45%, rgba(13,12,11,0.84) 100%)',
        }}
      />
    </div>
  );

  if (!unlocked) {
    return (
      <div className="relative min-h-screen text-[#F3ECE1]">
        {bgLayer}
        <VaultLockGate
          totalSites={MUSIC_CATALOG.length}
          onUnlock={handleUnlock}
          bgMuted={bgMuted}
          videoPaused={videoPaused}
          onToggleAudio={toggleBgAudio}
          onToggleVideo={toggleBgVideo}
        />
      </div>
    );
  }

  return (
    <div className="studio-backdrop relative min-h-screen pb-32 text-[#F3ECE1]">
      {bgLayer}
      <div className="relative z-10">
      {/* Sticky Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[#F3ECE1]/12 bg-[#0D0C0B]/74 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E89B3C]/35 bg-[#E89B3C]/12 text-[#E89B3C]">
              <VinylRecord size={20} weight="duotone" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-serif-display text-xl leading-none tracking-wide text-[#F3ECE1] sm:text-2xl">
                  Hi-Fi Vault
                </span>
                <span className="hidden rounded border border-[#34D399]/30 bg-[#34D399]/10 px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#34D399] sm:inline">
                  24-BIT LOSSLESS
                </span>
              </div>
              <p className="font-mono-tech hidden text-[10px] uppercase tracking-[0.14em] text-[#756E65] sm:block">
                {MUSIC_CATALOG.length} Live-Verified Audio Hubs &bull; Zero Paywalls
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={toggleBgAudio}
              title={bgMuted ? 'Unmute background video' : 'Mute background video'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3ECE1]/12 bg-[#171513]/85 text-[#D7CFC4] transition hover:border-[#E89B3C]/45 hover:text-[#F3ECE1]"
            >
              {bgMuted ? <SpeakerSlash size={15} /> : <SpeakerHigh size={15} className="text-[#E89B3C]" />}
            </button>

            <button
              onClick={toggleBgVideo}
              title={videoPaused ? 'Play background video' : 'Pause background video'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3ECE1]/12 bg-[#171513]/85 text-[#D7CFC4] transition hover:border-[#E89B3C]/45 hover:text-[#F3ECE1]"
            >
              {videoPaused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
            </button>

            <button
              onClick={() => setSetupOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E89B3C]/35 bg-[#E89B3C]/12 px-3 py-2 font-mono-tech text-[11px] font-medium text-[#E89B3C] transition hover:bg-[#E89B3C]/20"
            >
              <SlidersHorizontal size={14} weight="bold" />
              <span className="hidden sm:inline">Soulseek &amp; FLAC Guide</span>
              <span className="sm:hidden">Guides</span>
            </button>

            <button
              onClick={() => setOnlySaved((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono-tech text-[11px] font-medium transition ${
                onlySaved
                  ? 'border-[#E89B3C] bg-[#E89B3C] text-[#0D0C0B]'
                  : 'border-[#F3ECE1]/12 bg-[#171513] text-[#D7CFC4] hover:border-[#F3ECE1]/25'
              }`}
            >
              <BookmarkSimple size={14} weight={onlySaved ? 'fill' : 'regular'} />
              <span>Crate ({savedIds.length})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12">
        {/* Hero Masthead */}
        <section className="relative overflow-hidden rounded-3xl border border-[#F3ECE1]/14 bg-[#141210]/72 p-6 backdrop-blur-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3ECE1]/12 bg-[#1D1A17] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#E89B3C]">
                <Waveform size={14} weight="duotone" />
                Analog Hi-Fi Directory &bull; Live Radio Deck Docked Below
              </div>

              <h1 className="font-serif-display mt-4 text-4xl leading-[0.98] text-[#F3ECE1] sm:text-6xl">
                Cancel Spotify. Own Your <span className="italic text-[#E89B3C]">Lossless</span> Sound.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#ABA296] sm:text-base">
                {MUSIC_CATALOG.length} strictly verified, live-checked free FLAC rippers, Soulseek
                setups, anime &amp; game OST archives, AI stem splitters, open-source music clients,
                and 24/7 underground radio stations — all previewable live inside one clean vault.
              </p>
            </div>

            {/* Studio Spec Readout */}
            <div className="grid grid-cols-3 gap-2.5 lg:col-span-4">
              <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1A1714] p-3.5">
                <div className="flex items-center gap-1.5 text-[#34D399]">
                  <Disc size={15} weight="duotone" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider">LIVE</span>
                </div>
                <p className="font-mono-tech mt-1.5 text-2xl font-semibold text-[#F3ECE1]">
                  {MUSIC_CATALOG.length}
                </p>
                <p className="text-[11px] text-[#756E65]">Verified sites</p>
              </div>

              <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1A1714] p-3.5">
                <div className="flex items-center gap-1.5 text-[#E89B3C]">
                  <Star size={15} weight="fill" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider">ELITE</span>
                </div>
                <p className="font-mono-tech mt-1.5 text-2xl font-semibold text-[#F3ECE1]">
                  {topPickCount}
                </p>
                <p className="text-[11px] text-[#756E65]">Top picks</p>
              </div>

              <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1A1714] p-3.5">
                <div className="flex items-center gap-1.5 text-[#A78BFA]">
                  <Radio size={15} weight="duotone" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider">DECKS</span>
                </div>
                <p className="font-mono-tech mt-1.5 text-2xl font-semibold text-[#F3ECE1]">7</p>
                <p className="text-[11px] text-[#756E65]">24/7 radio</p>
              </div>
            </div>
          </div>

          {/* 1-Click Vibe / Mood Matcher Strip */}
          <div className="mt-7 border-t border-[#F3ECE1]/8 pt-5">
            <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9E9589]">
              <Headphones size={13} className="text-[#E89B3C]" />
              1-Click Audio Vibe Filter
            </div>
            <div className="flex flex-wrap gap-2">
              {VIBE_PRESETS.map((v) => {
                const active = selectedCategory === v.category;
                return (
                  <button
                    key={v.id}
                    onClick={() => {
                      setSelectedCategory(active ? 'All' : (v.category ?? 'All'));
                      setVisibleCount(36);
                    }}
                    className={`rounded-xl border px-3.5 py-2 text-left transition ${
                      active
                        ? 'border-[#E89B3C] bg-[#E89B3C]/16 text-[#F3ECE1]'
                        : 'border-[#F3ECE1]/10 bg-[#1B1815] text-[#D7CFC4] hover:border-[#E89B3C]/35 hover:bg-[#221E1A]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{v.label}</div>
                    <div className="text-[10px] text-[#8E8579]">{v.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Search & Category Filter Console */}
        <section className="mt-6 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <MagnifyingGlass
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#756E65]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(36);
                }}
                placeholder="Search FLAC, Soulseek, Qobuz, Anime OST, Synthwave, UVR5, Foobar..."
                className="w-full rounded-2xl border border-[#F3ECE1]/12 bg-[#161412] py-3 pl-10 pr-10 text-sm text-[#F3ECE1] placeholder-[#756E65] outline-none transition focus:border-[#E89B3C]"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#756E65] hover:text-[#F3ECE1]"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <button
              onClick={() => {
                setOnlyTopPicks((v) => !v);
                setVisibleCount(36);
              }}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-2xl border px-4 py-3 font-mono-tech text-xs font-medium transition ${
                onlyTopPicks
                  ? 'border-[#E89B3C] bg-[#E89B3C] text-[#0D0C0B]'
                  : 'border-[#F3ECE1]/12 bg-[#161412] text-[#D7CFC4] hover:border-[#E89B3C]/40'
              }`}
            >
              <Sparkle size={15} weight={onlyTopPicks ? 'fill' : 'duotone'} />
              Top Picks ({topPickCount})
            </button>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['All', ...MUSIC_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(36);
                  }}
                  className={`shrink-0 rounded-xl border px-3 py-1.5 font-mono-tech text-[11px] font-medium transition ${
                    active
                      ? 'border-[#E89B3C] bg-[#E89B3C]/18 text-[#E89B3C]'
                      : 'border-[#F3ECE1]/10 bg-[#161412] text-[#9E9589] hover:border-[#F3ECE1]/25 hover:text-[#F3ECE1]'
                  }`}
                >
                  {cat}{' '}
                  <span className="opacity-65">({categoryCounts[cat] ?? 0})</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Meta */}
        <div className="mt-5 flex items-center justify-between text-xs text-[#9E9589]">
          <span className="font-mono-tech">
            Showing <strong className="text-[#F3ECE1]">{displayed.length}</strong> of{' '}
            <strong className="text-[#F3ECE1]">{filtered.length}</strong> verified sites
          </span>
          {(selectedCategory !== 'All' || search || onlyTopPicks || onlySaved) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearch('');
                setOnlyTopPicks(false);
                setOnlySaved(false);
                setVisibleCount(36);
              }}
              className="font-mono-tech text-[11px] text-[#E89B3C] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Grid */}
        {displayed.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#F3ECE1]/10 bg-[#161412] p-12 text-center">
            <VinylRecord size={40} className="mx-auto text-[#756E65]" />
            <h3 className="mt-3 text-base font-semibold text-[#F3ECE1]">No matching audio hubs</h3>
            <p className="mt-1 text-xs text-[#9E9589]">
              Try clearing your search or switching back to All categories.
            </p>
          </div>
        ) : (
          <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((site, idx) => (
              <MusicCard
                key={site.id}
                site={site}
                index={idx}
                isSaved={savedIds.includes(site.id)}
                onToggleSave={toggleSave}
                onPreview={setPreviewSite}
              />
            ))}
          </section>
        )}

        {/* Load More */}
        {visibleCount < filtered.length && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setVisibleCount((c) => c + 36)}
              className="rounded-2xl border border-[#E89B3C]/40 bg-[#1A1714] px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#E89B3C] transition hover:bg-[#E89B3C] hover:text-[#0D0C0B]"
            >
              Load More ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </main>

      {/* Modals & Docked Live Vinyl Radio Player */}
      <LivePreviewModal site={previewSite} onClose={() => setPreviewSite(null)} />
      <HifiSetupDrawer open={setupOpen} onClose={() => setSetupOpen(false)} />
      <VinylRadioDock />
      </div>
    </div>
  );
}
