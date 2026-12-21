import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  SpeakerHigh,
  SpeakerSlash,
  Radio,
  CaretUp,
  CaretDown,
  ArrowSquareOut,
} from '@phosphor-icons/react';
import { RADIO_STATIONS, type RadioStation } from '../data/radioStations';

export function VinylRadioDock() {
  const [stationIndex, setStationIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const station: RadioStation = RADIO_STATIONS[stationIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const startPlayback = async (nextStation: RadioStation) => {
    const audio = audioRef.current;
    if (!audio) return;
    setStreamError(null);
    setIsLoading(true);
    try {
      audio.src = nextStation.streamUrl;
      audio.load();
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setStreamError('Stream busy — try next station');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    await startPlayback(station);
  };

  const switchStation = async (nextIdx: number) => {
    const wrapped = (nextIdx + RADIO_STATIONS.length) % RADIO_STATIONS.length;
    setStationIndex(wrapped);
    if (isPlaying) {
      await startPlayback(RADIO_STATIONS[wrapped]);
    } else {
      setStreamError(null);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        crossOrigin="anonymous"
        onPlaying={() => {
          setIsPlaying(true);
          setIsLoading(false);
          setStreamError(null);
        }}
        onWaiting={() => setIsLoading(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setStreamError('Stream unavailable — switch deck');
        }}
      />

      {/* Station Selector Popover */}
      {drawerOpen && (
        <div className="panel-in fixed bottom-[86px] left-1/2 z-50 w-[min(94vw,540px)] -translate-x-1/2 rounded-2xl border border-[#F3ECE1]/14 bg-[#161412]/96 p-3 shadow-2xl backdrop-blur-xl">
          <div className="mb-2 flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <Radio size={15} weight="duotone" className="text-[#E89B3C]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F3ECE1]/80">
                Live 24/7 Analog Decks ({RADIO_STATIONS.length})
              </span>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className="font-mono-tech text-[11px] text-[#9E9589] hover:text-[#F3ECE1]"
            >
              CLOSE
            </button>
          </div>
          <div className="grid max-h-[280px] gap-1.5 overflow-y-auto pr-1">
            {RADIO_STATIONS.map((st, idx) => {
              const active = idx === stationIndex;
              return (
                <button
                  key={st.id}
                  onClick={() => {
                    setStationIndex(idx);
                    setDrawerOpen(false);
                    void startPlayback(st);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition ${
                    active
                      ? 'border-[#E89B3C]/50 bg-[#E89B3C]/12 text-[#F3ECE1]'
                      : 'border-transparent bg-[#1F1C19]/70 text-[#D7CFC4] hover:border-[#F3ECE1]/12 hover:bg-[#26221E]'
                  }`}
                >
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: st.accent }}
                      />
                      <span className="truncate text-sm font-semibold">{st.name}</span>
                      <span className="font-mono-tech shrink-0 rounded bg-[#0D0C0B]/70 px-1.5 py-0.5 text-[10px] text-[#E89B3C]">
                        {st.bitrate}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#9E9589]">{st.vibe}</p>
                  </div>
                  <span className="font-mono-tech shrink-0 text-[10px] uppercase tracking-wider text-[#9E9589]">
                    {active && isPlaying ? 'ON AIR' : 'TUNE'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Docked Mini Vinyl / Cassette Radio Console */}
      <div className="fixed bottom-3 left-1/2 z-40 w-[min(96vw,860px)] -translate-x-1/2">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#F3ECE1]/14 bg-[#141210]/94 px-3 py-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:gap-4 sm:px-4">
          {/* Left: Spinning Vinyl Disc + Station Info */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={togglePlay}
              title={isPlaying ? 'Pause radio' : 'Play radio'}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F3ECE1]/15 bg-[#090808] shadow-inner"
            >
              {/* Grooves */}
              <div
                className={`absolute inset-0 rounded-full border-2 border-[#2A2622] ${
                  isPlaying ? 'vinyl-spinning' : 'vinyl-paused'
                }`}
                style={{
                  background:
                    'repeating-radial-gradient(circle at center, #12100E 0px, #12100E 2px, #1E1B18 3px, #12100E 4px)',
                }}
              >
                <div
                  className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/50"
                  style={{ backgroundColor: station.accent }}
                >
                  <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0D0C0B]" />
                </div>
              </div>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono-tech text-[9px] font-semibold uppercase tracking-wider ${
                    isPlaying
                      ? 'bg-[#E05252]/20 text-[#FF7B7B]'
                      : 'bg-[#F3ECE1]/8 text-[#9E9589]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPlaying ? 'animate-pulse bg-[#E05252]' : 'bg-[#756E65]'
                    }`}
                  />
                  {isLoading ? 'TUNING' : isPlaying ? 'ON AIR' : 'RADIO DECK'}
                </span>
                <span className="hidden font-mono-tech text-[10px] text-[#E89B3C] sm:inline">
                  {station.bitrate}
                </span>
              </div>

              <div className="mt-0.5 flex items-center gap-2">
                <button
                  onClick={() => setDrawerOpen((v) => !v)}
                  className="flex min-w-0 items-center gap-1 text-left text-sm font-semibold text-[#F3ECE1] hover:text-[#E89B3C]"
                >
                  <span className="truncate">{station.name}</span>
                  {drawerOpen ? (
                    <CaretDown size={13} className="shrink-0 text-[#9E9589]" />
                  ) : (
                    <CaretUp size={13} className="shrink-0 text-[#9E9589]" />
                  )}
                </button>
                <a
                  href={station.homeUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Open station website"
                  className="hidden text-[#756E65] hover:text-[#F3ECE1] sm:inline-flex"
                >
                  <ArrowSquareOut size={13} />
                </a>
              </div>
              <p className="truncate text-[11px] text-[#9E9589]">
                {streamError ? (
                  <span className="text-[#FF7B7B]">{streamError}</span>
                ) : (
                  station.genre
                )}
              </p>
            </div>
          </div>

          {/* Center: Live VU Meter + Transport Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* VU Equalizer */}
            <div
              className="mr-1 hidden h-6 items-end gap-[3px] px-1 sm:flex"
              aria-hidden="true"
            >
              <span
                className={`w-[3px] rounded-full bg-[#34D399] transition-all ${
                  isPlaying ? 'vu-bar-1' : 'h-[25%] opacity-35'
                }`}
              />
              <span
                className={`w-[3px] rounded-full bg-[#E89B3C] transition-all ${
                  isPlaying ? 'vu-bar-2' : 'h-[40%] opacity-35'
                }`}
              />
              <span
                className={`w-[3px] rounded-full bg-[#E89B3C] transition-all ${
                  isPlaying ? 'vu-bar-3' : 'h-[20%] opacity-35'
                }`}
              />
              <span
                className={`w-[3px] rounded-full bg-[#34D399] transition-all ${
                  isPlaying ? 'vu-bar-4' : 'h-[30%] opacity-35'
                }`}
              />
            </div>

            <button
              onClick={() => void switchStation(stationIndex - 1)}
              title="Previous station"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F3ECE1]/10 bg-[#1E1B18] text-[#D7CFC4] hover:border-[#E89B3C]/40 hover:text-[#F3ECE1]"
            >
              <SkipBack size={14} weight="fill" />
            </button>

            <button
              onClick={() => void togglePlay()}
              title={isPlaying ? 'Pause' : 'Play'}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E89B3C] text-[#0D0C0B] shadow-md transition hover:bg-[#F3AC52] active:scale-95"
            >
              {isPlaying ? (
                <Pause size={16} weight="fill" />
              ) : (
                <Play size={16} weight="fill" className="ml-0.5" />
              )}
            </button>

            <button
              onClick={() => void switchStation(stationIndex + 1)}
              title="Next station"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F3ECE1]/10 bg-[#1E1B18] text-[#D7CFC4] hover:border-[#E89B3C]/40 hover:text-[#F3ECE1]"
            >
              <SkipForward size={14} weight="fill" />
            </button>
          </div>

          {/* Right: Volume + Deck Switcher */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              onClick={() => setIsMuted((m) => !m)}
              title={isMuted ? 'Unmute' : 'Mute'}
              className="text-[#9E9589] hover:text-[#F3ECE1]"
            >
              {isMuted || volume === 0 ? (
                <SpeakerSlash size={16} />
              ) : (
                <SpeakerHigh size={16} />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(parseFloat(e.target.value));
              }}
              aria-label="Radio volume"
              className="h-1 w-20 cursor-pointer accent-[#E89B3C]"
            />
            <button
              onClick={() => setDrawerOpen((v) => !v)}
              className="font-mono-tech rounded-lg border border-[#F3ECE1]/12 bg-[#1E1B18] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[#F3ECE1] hover:border-[#E89B3C]/40"
            >
              7 Decks
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
