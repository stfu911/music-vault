import { useState } from 'react';
import {
  LockKey,
  CheckCircle,
  ArrowUpRight,
  VinylRecord,
  Sparkle,
  SpeakerHigh,
  SpeakerSlash,
  Play,
  Pause,
} from '@phosphor-icons/react';

interface VaultLockGateProps {
  totalSites: number;
  onUnlock: () => void;
  bgMuted: boolean;
  videoPaused: boolean;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
}

const VALID_POST_REGEX =
  /^https?:\/\/(www\.)?(x\.com|twitter\.com)\/(forhanix|itsawful911)\/status\/\d+/i;

export function VaultLockGate({
  totalSites,
  onUnlock,
  bgMuted,
  videoPaused,
  onToggleAudio,
  onToggleVideo,
}: VaultLockGateProps) {
  const [followedForhanix, setFollowedForhanix] = useState(false);
  const [followedAwful, setFollowedAwful] = useState(false);
  const [postUrl, setPostUrl] = useState('');
  const [error, setError] = useState('');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followedForhanix || !followedAwful) {
      setError('Step 1: Follow both @Forhanix and @itsawful911 on X first.');
      return;
    }
    const trimmed = postUrl.trim();
    if (!VALID_POST_REGEX.test(trimmed)) {
      setError('Paste a valid @itsawful911 or @Forhanix post link (https://x.com/.../status/...).');
      return;
    }
    setError('');
    onUnlock();
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-[#F3ECE1]/16 bg-[#141210]/82 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E89B3C]/30 bg-[#E89B3C]/12 px-3 py-1 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#E89B3C]">
            <VinylRecord size={14} weight="duotone" className="vinyl-spinning" />
            HI-FI VAULT // LOCKED
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleAudio}
              title={bgMuted ? 'Unmute background video' : 'Mute background video'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F3ECE1]/14 bg-[#1B1815]/85 text-[#D7CFC4] transition hover:border-[#E89B3C]/50 hover:text-[#F3ECE1]"
            >
              {bgMuted ? <SpeakerSlash size={15} /> : <SpeakerHigh size={15} className="text-[#E89B3C]" />}
            </button>
            <button
              type="button"
              onClick={onToggleVideo}
              title={videoPaused ? 'Play background video' : 'Pause background video'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F3ECE1]/14 bg-[#1B1815]/85 text-[#D7CFC4] transition hover:border-[#E89B3C]/50 hover:text-[#F3ECE1]"
            >
              {videoPaused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
            </button>
          </div>
        </div>

        <h1 className="font-serif-display mt-5 text-4xl leading-[1.02] text-[#F3ECE1] sm:text-5xl">
          Cancel Spotify. Unlock the <span className="italic text-[#E89B3C]">Lossless</span> Vault.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#ABA296]">
          {totalSites} live-verified FLAC rippers, Soulseek setups, anime &amp; game OST archives,
          AI stem splitters, and a built-in 24/7 underground vinyl radio deck.
        </p>

        {/* Step 1: Follow @Forhanix & @itsawful911 */}
        <div className="mt-6 space-y-2.5">
          <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1B1815]/90 p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/forhanix-avatar.jpg"
                  alt="@Forhanix"
                  className="h-10 w-10 rounded-full border border-[#E89B3C]/40 object-cover"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E9589]">
                      STEP 01A
                    </span>
                    {followedForhanix && (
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
                onClick={() => setFollowedForhanix(true)}
                className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  followedForhanix
                    ? 'border border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399]'
                    : 'bg-[#F3ECE1] text-[#0D0C0B] hover:bg-[#E89B3C]'
                }`}
              >
                {followedForhanix ? 'Followed' : 'Follow'}
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1B1815]/90 p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/awful-avatar.png"
                  alt="@itsawful911"
                  className="h-10 w-10 rounded-full border border-[#E89B3C]/40 object-cover"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E9589]">
                      STEP 01B
                    </span>
                    {followedAwful && (
                      <CheckCircle size={14} weight="fill" className="text-[#34D399]" />
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#F3ECE1]">Follow @itsawful911 on X</p>
                </div>
              </div>
              <a
                href="https://x.com/itsawful911"
                target="_blank"
                rel="noreferrer"
                onClick={() => setFollowedAwful(true)}
                className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  followedAwful
                    ? 'border border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399]'
                    : 'bg-[#F3ECE1] text-[#0D0C0B] hover:bg-[#E89B3C]'
                }`}
              >
                {followedAwful ? 'Followed' : 'Follow'}
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          </div>
        </div>

        {/* Step 2: Post link */}
        <form onSubmit={handleUnlock} className="mt-3.5 space-y-3">
          <div className="rounded-2xl border border-[#F3ECE1]/10 bg-[#1B1815]/90 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E9589]">
                STEP 02 — PASTE POST LINK
              </span>
              <a
                href="https://x.com/itsawful911"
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
              placeholder="https://x.com/itsawful911/status/..."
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
