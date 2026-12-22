import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/navbar";
import { Footer } from "@/components/portfolio/footer";
import { DateTool } from "@/components/tools/date-tool";
import { UnicodeTool } from "@/components/tools/unicode-tool";
import { LandTool } from "@/components/tools/land-tool";
import { EngineeringTool } from "@/components/tools/engineering-tool";
import { LanguageProvider, useI18n } from "@/lib/i18n";

const title = "Nepali & Engineering Tools | Land, Units, Dates & Unicode | Er. Suman Khadka";
const description = "Convert Nepal’s land units, engineering measurements, Bikram Sambat and Gregorian dates, and Romanized Nepali into Unicode with free browser-local tools.";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://www.suman-khadka.com.np/tools" }],
  }),
  component: ToolsPage,
});

function ToolsPage() {
  return <LanguageProvider><Navbar /><ToolsContent /><Footer /></LanguageProvider>;
}

function ToolsContent() {
  const { lang, t } = useI18n();
  return <main className="min-h-screen bg-background px-4 pb-20 pt-48 text-foreground sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 border-b border-border pb-8">
        <p className="technical-label text-muted-foreground">Er. Suman Khadka</p>
        <h1 className="mt-4 font-display text-5xl font-light sm:text-6xl">{t.nav.tools}</h1>
        <p className="mt-4 text-base text-muted-foreground">{lang === "ne" ? "नेपाली जग्गा, इन्जिनियरिङ एकाइ, मिति र युनिकोड रूपान्तरण" : "Nepali land, engineering units, dates & Unicode"}</p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-2"><LandTool /><EngineeringTool /><DateTool /><UnicodeTool /></div>
    </div>
  </main>;
}