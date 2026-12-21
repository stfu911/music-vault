import { useState } from 'react';
import {
  X,
  Copy,
  Check,
  TerminalWindow,
  SlidersHorizontal,
  ArrowSquareOut,
} from '@phosphor-icons/react';

interface SetupCard {
  id: string;
  title: string;
  badge: string;
  summary: string;
  command?: string;
  url: string;
  steps: string[];
}

const SETUP_CARDS: SetupCard[] = [
  {
    id: 'nicotine',
    title: 'Nicotine+ (Soulseek P2P)',
    badge: '24-bit FLAC King',
    summary:
      'Open-source Soulseek client with the deepest library of rare FLAC albums, vinyl rips, Japanese pressings, and underground bootlegs.',
    command: 'winget install Nicotine+.Nicotine+',
    url: 'https://nicotine-plus.org',
    steps: [
      'Install Nicotine+ and pick any username/password.',
      'Share at least one music folder so peers never auto-ban you.',
      'Filter searches with "flac" or "24bit" for instant lossless albums.',
    ],
  },
  {
    id: 'spicetify',
    title: 'Spicetify + Marketplace',
    badge: 'Spotify Mod',
    summary:
      'Strip bloat, unlock lyrics, custom themes, and community plugins on Spotify Desktop in one PowerShell command.',
    command: 'iwr -useb https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | iex',
    url: 'https://spicetify.app',
    steps: [
      'Run the PowerShell snippet above (Windows) or brew install spicetify-cli (macOS).',
      'Accept the prompt to install Spicetify Marketplace.',
      'Enable adblock, full-screen lyrics, and lossless UI themes inside Spotify.',
    ],
  },
  {
    id: 'squid-lucida',
    title: 'Squid.wtf & Lucida',
    badge: 'Zero-Login FLAC',
    summary:
      'Grab 16-bit/24-bit FLAC albums directly from Qobuz & Tidal in your browser with zero accounts or torrenting.',
    url: 'https://squid.wtf',
    steps: [
      'Open Squid.wtf (Qobuz/Tidal) or Lucida.to (multi-platform).',
      'Paste any track, album, or playlist URL and choose FLAC lossless.',
      'Downloads include embedded cover art and full ID3/Vorbis tags.',
    ],
  },
  {
    id: 'uvr5',
    title: 'Ultimate Vocal Remover 5',
    badge: 'Local AI Stems',
    summary:
      'Split any song into studio-clean vocals, drums, bass, and instrumentals locally on your GPU — zero monthly subscriptions.',
    url: 'https://ultimatevocalremover.com',
    steps: [
      'Download UVR5 for Windows/macOS/Linux (free & open source).',
      'Select MDX-Net or Demucs v4 (htdemucs_ft) inside the Model Downloader.',
      'Drop any FLAC/WAV track to export lossless stems in seconds.',
    ],
  },
  {
    id: 'foobar-musicbee',
    title: 'MusicBee / foobar2000 (WASAPI)',
    badge: 'Bit-Perfect Audio',
    summary:
      'Bypass Windows mixer resampling so your DAC receives untouched 24-bit/192kHz lossless audio.',
    command: 'winget install MusicBee.MusicBee',
    url: 'https://getmusicbee.com',
    steps: [
      'Install MusicBee (or foobar2000) and open Preferences → Player.',
      'Switch Output Device to WASAPI (Exclusive) for bit-perfect playback.',
      'Pair with Spek or Lossless Audio Checker to verify true FLAC files.',
    ],
  },
  {
    id: 'navidrome',
    title: 'Navidrome Personal Streaming',
    badge: 'Own Your Spotify',
    summary:
      'Turn your local FLAC collection into your own private Spotify server streamable on iOS/Android via Symfonium or Amperfy.',
    command: 'docker run -d --name navidrome -p 4533:4533 -v /music:/music:ro deluan/navidrome',
    url: 'https://www.navidrome.org',
    steps: [
      'Point Navidrome at your local FLAC folder (Docker or single binary).',
      'Connect from mobile using Symfonium (Android) or Amperfy (iOS).',
      'Zero ads, zero takedowns, full offline FLAC caching.',
    ],
  },
];

interface HifiSetupDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function HifiSetupDrawer({ open, onClose }: HifiSetupDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!open) return null;

  const copyCommand = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="panel-in relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#F3ECE1]/14 bg-[#141210] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F3ECE1]/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E89B3C]/30 bg-[#E89B3C]/12 text-[#E89B3C]">
              <SlidersHorizontal size={18} weight="duotone" />
            </div>
            <div>
              <h2 className="font-serif-display text-2xl leading-none text-[#F3ECE1]">
                Soulseek, FLAC &amp; Hi-Fi Quickstart
              </h2>
              <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9589]">
                6 Battle-Tested Setups to Ditch Monthly Streaming Forever
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3ECE1]/10 bg-[#1E1B18] text-[#D7CFC4] hover:border-[#E89B3C]/40 hover:text-[#F3ECE1]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="grid gap-4 overflow-y-auto p-6 md:grid-cols-2">
          {SETUP_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-2xl border border-[#F3ECE1]/10 bg-[#1A1714] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#F3ECE1]">{card.title}</h3>
                  <span className="font-mono-tech shrink-0 rounded-md border border-[#E89B3C]/25 bg-[#E89B3C]/10 px-2 py-0.5 text-[10px] font-medium text-[#E89B3C]">
                    {card.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#ABA296]">
                  {card.summary}
                </p>

                {card.command && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#F3ECE1]/10 bg-[#0D0C0B] px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <TerminalWindow size={14} className="shrink-0 text-[#34D399]" />
                      <code className="font-mono-tech truncate text-[11px] text-[#E6DFD3]">
                        {card.command}
                      </code>
                    </div>
                    <button
                      onClick={() => void copyCommand(card.id, card.command!)}
                      className="font-mono-tech flex shrink-0 items-center gap-1 rounded-lg bg-[#1E1B18] px-2 py-1 text-[10px] text-[#F3ECE1] hover:bg-[#2C2723]"
                    >
                      {copiedId === card.id ? (
                        <>
                          <Check size={12} className="text-[#34D399]" />
                          COPIED
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          COPY
                        </>
                      )}
                    </button>
                  </div>
                )}

                <ol className="mt-3 space-y-1.5 pl-4 text-xs text-[#C7BFB3] list-decimal">
                  {card.steps.map((step, i) => (
                    <li key={i} className="leading-snug">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F3ECE1]/8">
                <a
                  href={card.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[#E89B3C] hover:text-[#F3AC52]"
                >
                  Open official site
                  <ArrowSquareOut size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
