import { useState } from 'react';
import {
  LockKey,
  CheckCircle,
  ArrowUpRight,
  VinylRecord,
  Sparkle,
} from '@phosphor-icons/react';

interface VaultLockGateProps {
  totalSites: number;
  onUnlock: () => void;
}

const VALID_POST_REGEX =
  /^https?:\/\/(www\.)?(x\.com|twitter\.com)\/forhanix\/status\/\d+/i;

export function VaultLockGate({ totalSites, onUnlock }: VaultLockGateProps) {
  const [followed, setFollowed] = useState(false);
  const [postUrl, setPostUrl] = useState('');
  const [error, setError] = useState('');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followed) {
      setError('Step 1: Follow @Forhanix on X first.');
      return;
    }
    const trimmed = postUrl.trim();
    if (!VALID_POST_REGEX.test(trimmed)) {
      setError('Paste any valid @Forhanix post link (https://x.com/Forhanix/status/...).');
      return;
    }
    setError('');
    onUnlock();
  };

  return (
    <div className="studio-backdrop relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-[#F3ECE1]/14 bg-[#141210]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E89B3C]/30 bg-[#E89B3C]/10 px-3 py-1 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#E89B3C]">
            <VinylRecord size={14} weight="duotone" className="vinyl-spinning" />
            HI-FI VAULT // LOCKED
          </div>
          <span className="font-mono-tech text-[11px] text-[#34D399]">
            {totalSites} VERIFIED SITES
          </span>
        </div>

        <h1 className="font-serif-display mt-5 text-4xl leading-[1.02] text-[#F3ECE1] sm:text-5xl">
          Cancel Spotify. Unlock the <span className="italic text-[#E89B3C]">Lossless</span> Vault.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#ABA296]">
          {totalSites} live-verified FLAC rippers, Soulseek setups, anime &amp; game OST archives,
          AI stem splitters, and a built-in 24/7 underground vinyl radio deck.
        </p>

        {/* Step 1: Follow @Forhanix */}
        <div className="mt-6 rounded-2xl border border-[#F3ECE1]/10 bg-[#1B1815] p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/forhanix-avatar.jpg"
                alt="@Forhanix"
                className="h-11 w-11 rounded-full border border-[#E89B3C]/40 object-cover"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E9589]">
                    STEP 01
                  </span>
                  {followed && (
                    <CheckCircle size={14} weight="fill" className="text-[#34D399]" />
                  )}
                </div>
                <p className="text-sm font-semibold text-[#F3ECE1]">Follow @Forhanix on X</p>
              </div>
            </div>
            <a
              href="https://x.com/Forhanix"
              target="_blank"
              rel="noreferrer"
              onClick={() => setFollowed(true)}
              className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                followed
                  ? 'border border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399]'
                  : 'bg-[#F3ECE1] text-[#0D0C0B] hover:bg-[#E89B3C]'
              }`}
            >
              {followed ? 'Followed' : 'Follow'}
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>

        {/* Step 2: Any @Forhanix post link */}
        <form onSubmit={handleUnlock} className="mt-4 space-y-3">
          <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1B1815] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E9589]">
                STEP 02 — PASTE ANY @FORHANIX POST LINK
              </span>
              <a
                href="https://x.com/Forhanix"
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-[10px] text-[#E89B3C] hover:underline"
              >
                Open profile ↗
              </a>
            </div>
            <input
              type="url"
              value={postUrl}
              onChange={(e) => {
                setPostUrl(e.target.value);
                if (error) setError('');
              }}
              placeholder="https://x.com/Forhanix/status/..."
              className="mt-2.5 w-full rounded-xl border border-[#F3ECE1]/12 bg-[#0D0C0B] px-3.5 py-2.5 font-mono-tech text-xs text-[#F3ECE1] placeholder-[#6B645C] outline-none focus:border-[#E89B3C]"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-[#E05252]/35 bg-[#E05252]/12 px-3.5 py-2 text-xs text-[#FF8F8F]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E89B3C] px-5 py-3.5 text-sm font-bold text-[#0D0C0B] shadow-lg transition hover:bg-[#F3AC52] active:scale-[0.99]"
          >
            <LockKey size={17} weight="bold" />
            Unlock Hi-Fi Vault
            <Sparkle size={15} weight="fill" />
          </button>
        </form>
      </div>
    </div>
  );
}
