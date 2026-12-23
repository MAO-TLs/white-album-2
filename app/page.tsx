import { InstallAnchorRelease } from "./InstallAnchorRelease";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";

export const dynamic = "force-static";

const completeDownloadUrl =
  "https://github.com/MAO-TLs/white-album-2/releases/download/v3.0.0/White_Album_2_Complete_English_Release_v3.0.0.zip";
const releaseNotesUrl =
  "https://github.com/MAO-TLs/white-album-2/releases/tag/v3.0.0";

export default function Home() {
  return (
    <main>
      <InstallAnchorRelease />
      <section className="hero">
        <picture>
          <source
            media="(max-width: 900px)"
            srcSet="./wa2-winter-night-960.webp"
            type="image/webp"
          />
          <source srcSet="./wa2-winter-night.webp" type="image/webp" />
          {/* A plain relative fallback survives both local export and the GitHub Pages subpath. */}
          <img
            className="hero-backdrop"
            src="./wa2-winter-night.png"
            alt=""
            aria-hidden="true"
          />
        </picture>
<picture>
          <source
            media="(max-width: 900px)"
            srcSet="./wa2-winter-night-960.webp"
            type="image/webp"
          />
          <source srcSet="./wa2-winter-night.webp" type="image/webp" />
          {/* A plain relative fallback survives both local export and the GitHub Pages subpath. */}
          <img
            className="hero-backdrop hero-backdrop-soft"
            src="./wa2-winter-night.png"
            alt=""
            aria-hidden="true"
          />
        </picture>
        <SiteNav
          releaseHref="./"
          scriptHref="./script/"
          auditHref="./audit/"
          currentPage="release"
        />

        <div className="hero-grid shell">
          <div className="hero-copy">
            <p className="eyebrow">An English translation by MAO</p>
            <h1>
              WHITE
              <br />
              ALBUM 2
            </h1>
            <p className="dek">
              A complete English script for{" "}
              <em>WHITE ALBUM 2 Extended Edition</em>—translated from the
              Japanese for accuracy, character voice, and natural literary
              English.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={completeDownloadUrl}>
                Download English patch
                <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-secondary" href="./script/">
                Read script
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className="compatibility">Japanese Extended Edition required · Windows + Wine/CrossOver · 614.4 MB · <a href="#install">Installation instructions</a> · <a href={releaseNotesUrl}>Release notes</a></p>
          </div>

          <div aria-hidden="true" />
        </div>
      </section>

      <section className="release-strip" aria-label="Release information">
        <div className="shell release-grid">
          <div>
            <span className="release-label">Patch version</span>
            <strong>v3.0.0</strong>
          </div>
          <div>
            <span className="release-label">Coverage</span>
            <strong>Main game + <em>Special Contents</em></strong>
          </div>
          <div>
            <span className="release-label">Reader passages</span>
            <strong>77,198</strong>
          </div>
          <div>
            <span className="release-label">Status</span>
            <strong className="release-status">Released</strong>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <p className="eyebrow">Read online</p>
          <h2>Browse the complete script</h2>
          <p>
            Every main-game and <em>Special Contents</em> line is browsable beside its
            Japanese source. Search the current scene or the complete corpus,
            then jump directly to any reference.
          </p>
        </div>
        <div className="chapter-grid">
          <a
            className="chapter-card"
            href="./script/?route=intro&script=1001"
          >
            <span className="chapter-number">01</span>
            <div>
              <h3>Introductory Chapter</h3>
              <p>10,769 lines · 30 scripts</p>
            </div>
          </a>
          <a
            className="chapter-card"
            href="./script/?route=closing&script=2001"
          >
            <span className="chapter-number">02</span>
            <div>
              <h3>Closing Chapter</h3>
              <p>35,275 lines · 98 scripts</p>
            </div>
          </a>
          <a className="chapter-card" href="./script/?route=coda&script=3001">
            <span className="chapter-number">03</span>
            <div>
              <h3>Coda</h3>
              <p>25,152 lines · 77 scripts</p>
            </div>
          </a>
          <a
            className="chapter-card"
            href="./script/?route=special&script=6001"
          >
            <span className="chapter-number">04</span>
            <div>
              <h3>Special Contents</h3>
              <p>6,002 lines · 49 scripts</p>
            </div>
          </a>
        </div>
        <a className="text-link" href="./script/">
          Open the script browser <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="install-section" id="install">
        <div className="section shell">
          <div className="install-heading">
            <div className="section-heading">
              <p className="eyebrow">Installation</p>
              <h2>How to install the patch</h2>
            </div>
            <p className="install-requirement">
              Requires a legally obtained Japanese <em>WHITE ALBUM 2 Extended
              Edition</em> installation. One archive contains the native
              Windows and Wine/CrossOver main-game builds, the translated{" "}
              <em>Special Contents</em> application, all eleven audio dramas, and two
              translated digital novels as PDFs. A small local patcher creates
              English-subtitled versions of all fifteen main-game movies from
              the legally installed Japanese originals.
            </p>
          </div>

          <ol className="install-steps">
            <li>
              <span>01</span>
              <div>
                <h3>Back up the originals</h3>
                <p>
                  Back up the original main game and <em>Special Contents</em>, or at
                  minimum <code>WA2.exe</code>. The movie patcher also
                  preserves the Japanese movie files it replaces.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Choose your main-game build</h3>
                <p>
                  Open <code>Main Game</code>, choose either{" "}
                  <code>Windows</code> or <code>Wine-CrossOver</code>, and copy
                  everything inside <code>game files</code> into the game
                  directory. Preserve the <code>todokanai</code> and{" "}
                  <code>novels</code> subfolders. On Windows or standard Wine,
                  launch the replacement <code>WA2.exe</code>. Under CrossOver
                  on macOS, open <code>Launch WHITE ALBUM 2.command</code>.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Generate the translated movies</h3>
                <p>
                  Copy the entire <code>Main Game/Movie Patcher</code> folder
                  into the main-game directory beside <code>WA2.exe</code>.
                  Run its Windows, Wine, or CrossOver launcher. On first use it
                  downloads and verifies a pinned 106 MB FFmpeg build, then
                  generates all thirty high- and low-resolution movie assets
                  locally. Allow roughly 1.4 GB of free space.
                </p>
              </div>
            </li>
            <li>
              <span>04</span>
              <div>
                <h3>Run Special Contents</h3>
                <p>
                  Copy the three files in{" "}
                  <code>WHITE ALBUM 2 Special Contents/patch</code> into the
                  Japanese Special Contents folder, then launch{" "}
                  <code>WA2_Special_en.exe</code>. Under Wine or CrossOver, run
                  it inside the prefix or bottle containing the Japanese
                  Special Contents installation.
                </p>
              </div>
            </li>
            <li>
              <span>05</span>
              <div>
                <h3>Play the audio dramas</h3>
                <p>
                  Open any MKV in <code>Audio Drama</code>. MAO English is the
                  default embedded subtitle track, and matching SRT files are
                  included for players that need them.
                </p>
              </div>
            </li>
            <li>
              <span>06</span>
              <div>
                <h3>Read the digital novels</h3>
                <p>
                  The <code>novels</code> folder contains translated PDFs of{" "}
                  <em>The Snow Melts, and Until the Snow Falls</em> and{" "}
                  <em>The Idol Who Forgot How to Sing</em>.
                </p>
              </div>
            </li>
          </ol>

          <aside className="install-warning">
            <strong>Platform validation</strong>
            <p>
              The patch has been tested and confirmed working by users on
              Windows and Mac via Wine/CrossOver.
            </p>
          </aside>

          <aside className="install-warning">
            <strong>Movie playback errors on macOS?</strong>
            <p>
              A failure at the Leaf startup logo can indicate missing Wine media
              libraries, not a failed movie patch. The included macOS hotfix adds{" "}
              <code>Launch WHITE ALBUM 2 (Sikarugir).command</code> for an existing
              Wine bottle with Sikarugir Template-1.0.11 and engine
              WS12WineSikarugir10.0_6 installed. It loads the complete media
              framework and accelerated D3D9 renderer while retaining the MAO
              audio-subtitle hook. CrossOver users can keep using the existing
              CrossOver launcher. See the package README for setup requirements.
            </p>
          </aside>

          <aside className="install-warning">
            <strong>Cutscenes stay black on Windows?</strong>
            <p>
              If the game starts but movies stay black after you run the Movie
              Patcher, try the optional{" "}
              <a href="https://github.com/MAO-TLs/white-album-2/releases/tag/v2.1.1-movie-rc1">
                Movie Packet Repair (RC1)
              </a>
              . Close the game, then merge the ZIP&apos;s <code>Movie Patcher</code>{" "}
              folder into the game folder beside <code>WA2.exe</code>. Open
              that folder and run <code>Repair Movies (Windows).cmd</code>. Keep
              the backups until you&apos;ve replayed the affected cutscene.
            </p>
          </aside>

          <aside className="install-warning">
            <strong>Black screen at startup on Windows?</strong>
            <p>
              Install Microsoft&apos;s{" "}
              <a href="https://www.microsoft.com/en-us/download/details.aspx?id=8109">
                DirectX End-User Runtimes (June 2010)
              </a>
              . As a fallback, deleting <code>d3d9.dll</code> disables only the
              339 audio-only subtitle cues; the core translation remains
              available.
            </p>
          </aside>
        </div>
      </section>

      <section className="section shell credits-section">
        <div className="section-heading">
          <p className="eyebrow">Credits</p>
          <h2>MAO Translations</h2>
        </div>
        <dl className="credits">
          <div>
            <dt>Project Lead</dt>
            <dd>MAO</dd>
          </div>
          <div>
            <dt>Translator</dt>
            <dd>GPT-6.3 Astra</dd>
          </div>
          <div>
            <dt>Special Thanks</dt>
            <dd>The People</dd>
          </div>
        </dl>
        <p className="report-link">Found a problem? <a href="mailto:maotranslations@gmail.com">Email MAO</a> with the patch version and operating system and a screenshot or passage link.</p>
      </section>

      <SiteFooter />
    </main>
  );
}
