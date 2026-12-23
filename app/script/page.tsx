import type { Metadata } from "next";
import { SiteNav } from "../SiteNav";
import { SiteFooter } from "../SiteFooter";
import { ScriptBrowser } from "./ScriptBrowser";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Script Browser",
  description:
    "Browse all 77,198 main-game and Special Contents lines from the complete WHITE ALBUM 2 English translation beside the Japanese source.",
  alternates: {
    canonical: "https://mao-tls.github.io/white-album-2/script/",
  },
  openGraph: {
    title: "WHITE ALBUM 2 Script Browser",
    description:
      "Browse all 77,198 main-game and Special Contents lines beside the v3.0.0 MAO English translation.",
    url: "https://mao-tls.github.io/white-album-2/script/",
    siteName: "MAO Translations",
    images: [
      {
        url: "https://mao-tls.github.io/white-album-2/wa2-strasbourg.png",
        width: 1983,
        height: 793,
        alt: "Snow falling over a lamp-lit street in Strasbourg",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WHITE ALBUM 2 Script Browser",
    description:
      "Browse all 77,198 Japanese and English lines across the main game and Special Contents.",
    images: [
      "https://mao-tls.github.io/white-album-2/wa2-strasbourg.png",
    ],
  },
};

export default function ScriptPage() {
  return (
    <main className="reader-page">
      <header className="reader-header">
        <SiteNav
          releaseHref="../"
          scriptHref="./"
          auditHref="../audit/"
          currentPage="script"
        />
        <div className="reader-intro shell">
          <p className="eyebrow">WHITE ALBUM 2 · Script version v3.0.0</p>
          <h1>Script browser</h1>
          <label className="reader-help"><input type="checkbox" aria-controls="reader-guide" />Reader help</label><p id="reader-guide">
            Search the complete 77,198-line corpus or read any of its 254
            scripts beside the v3.0.0 MAO English translation. An optional
            comparison with the earlier Todokanai TL and bundled WA2Analysis
            prose can be displayed where aligned data is available.
          </p>
        </div>
      </header>
      <ScriptBrowser />
      <SiteFooter />
    </main>
  );
}
