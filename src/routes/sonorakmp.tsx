const SONORA_WEB_URL = "https://yurtemre7.github.io/SonoraKMP/";
const SONORA_GITHUB_URL = "https://github.com/yurtemre7/SonoraKMP";
const SONORA_RELEASES_URL =
  "https://github.com/yurtemre7/SonoraKMP/releases/latest";

const HIGHLIGHTS = [
  {
    label: "Your library",
    detail:
      "MediaStore or folder picker, Colour crate sorting, synced .lrc lyrics & tag editor.",
  },
  {
    label: "Clean playback",
    detail:
      "Gapless, ReplayGain, parametric EQ (AutoEQ), FLAC, Opus, AIFF & ALAC.",
  },
  {
    label: "Wi-Fi sharing",
    detail:
      "Local Jam for up to 8 phones, encrypted Device sync & Mixtape gifting.",
  },
  {
    label: "Native Android",
    detail:
      "Kotlin, Jetpack Compose, Material 3 Expressive & Android 7.0+.",
  },
] as const;

export default function SonoraKMP() {
  return (
    <div className="min-h-screen flex flex-col text-[#E2E8F0]">
      <nav className="p-4" aria-label="SonoraKMP navigation">
        <div className="flex justify-between items-center">
          <a href="/" className="text-lg font-bold hover:underline">
            ← yurtemre.de
          </a>
          <h2 className="font-bold text-center">SonoraKMP</h2>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center px-6 py-10 md:py-16">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-12 items-center">
          {/* Left: sharp overview, highlights, and direct links */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#E53E3E]">
                Newest Project · Android
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white my-0!">
                SonoraKMP
              </h1>
              <p className="text-base sm:text-lg leading-relaxed">
                A private, offline-first music player for the files you own. No
                account, no analytics — native Kotlin with Jetpack Compose and
                Material 3 Expressive.
              </p>
            </div>

            <ul className="space-y-2.5 text-sm border-t border-white/10 pt-5">
              {HIGHLIGHTS.map((item) => (
                <li key={item.label} className="leading-relaxed">
                  <span className="font-semibold text-white">
                    {item.label}
                  </span>
                  <span className="text-[#A0AEC0]"> — {item.detail}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                id="sonora-website-link"
                href={SONORA_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold"
              >
                <span>Visit website</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                id="sonora-apk-link"
                href={SONORA_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn-secondary inline-flex items-center px-4 py-2.5 rounded-md text-sm font-medium"
              >
                Download APK
              </a>
              <a
                id="sonora-github-link"
                href={SONORA_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium px-1"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Right: 2 clean screenshots directly over the Mount Fuji backdrop */}
          <div className="grid grid-cols-2 gap-4 items-start max-w-sm mx-auto md:max-w-none">
            <figure className="space-y-2">
              <img
                src="/sonorakmp/now-playing.png"
                alt="SonoraKMP now playing screen"
                width={720}
                height={1600}
                className="w-full h-auto rounded-2xl shadow-2xl border border-white/10"
              />
              <figcaption className="text-xs text-center text-[#A0AEC0]">
                Now playing
              </figcaption>
            </figure>
            <figure className="space-y-2 mt-6">
              <img
                src="/sonorakmp/library.png"
                alt="SonoraKMP albums library screen"
                width={720}
                height={1600}
                className="w-full h-auto rounded-2xl shadow-2xl border border-white/10"
              />
              <figcaption className="text-xs text-center text-[#A0AEC0]">
                Albums
              </figcaption>
            </figure>
          </div>
        </div>
      </main>
    </div>
  );
}
