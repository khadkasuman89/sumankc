import { useState } from "react";
import { Download, Languages, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import { romanToNepali } from "@/lib/tools/transliterate";
import { CopyButton } from "./copy-button";

export function UnicodeTool() {
  const { lang } = useI18n();
  const ne = lang === "ne";
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  return <section aria-labelledby="unicode-tool-title" className="rounded-lg border border-border bg-card p-5 sm:p-8">
    <Languages className="h-6 w-6 text-primary" />
    <h2 id="unicode-tool-title" className="mt-4 font-display text-2xl font-semibold">{ne ? "नेपाली युनिकोड" : "Nepali Unicode"}</h2>
    <div className="mt-6 space-y-2"><Label htmlFor="romanized-text">{ne ? "रोमन नेपाली" : "Romanized Nepali"}</Label><Textarea id="romanized-text" value={input} spellCheck={false} placeholder="namaste, mero naam suman ho." className="min-h-32 resize-y" onChange={(e) => { setInput(e.target.value); setOutput(romanToNepali(e.target.value)); }} /></div>
    <div className="mt-5 space-y-2"><div className="flex flex-wrap items-center justify-between gap-2"><Label htmlFor="unicode-text">{ne ? "नेपाली पाठ" : "Unicode Nepali"}</Label><CopyButton key={input} text={output} /></div><Textarea id="unicode-text" lang="ne" value={output} onChange={(e) => setOutput(e.target.value)} placeholder="नमस्ते, मेरो नाम सुमन हो।" className="min-h-32 resize-y text-lg leading-relaxed md:text-lg" /></div>
    <div className="mt-5 flex items-center gap-2">
      <Button variant="outline" type="button" disabled={!output} onClick={() => {
        const url = URL.createObjectURL(new Blob([output], { type: "text/plain;charset=utf-8" }));
        const link = document.createElement("a"); link.href = url; link.download = "nepali-unicode.txt"; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      }}><Download className="mr-2 h-4 w-4" />{ne ? "पाठ डाउनलोड" : "Download text"}</Button>
      <Button variant="ghost" size="icon" type="button" disabled={!input && !output} title={ne ? "खाली गर्नुहोस्" : "Clear text"} aria-label={ne ? "खाली गर्नुहोस्" : "Clear text"} onClick={() => { setInput(""); setOutput(""); }}><RotateCcw className="h-4 w-4" /></Button>
    </div>
    <details className="mt-6 border-t border-border pt-4 text-sm">
      <summary className="cursor-pointer font-medium text-muted-foreground">{ne ? "रोमन अक्षर तालिका" : "Roman spelling reference"}</summary>
      <dl className="mt-4 grid grid-cols-3 gap-x-3 gap-y-3 font-mono text-sm">{["a · अ", "aa · आ", "i · इ", "ii · ई", "u · उ", "uu · ऊ", "e · ए", "ai · ऐ", "o · ओ", "au · औ", "kh · ख", "gh · घ", "ch · च", "chh · छ", "T · ट", "Th · ठ", "D · ड", "Dh · ढ", "sh · श", "Sh · ष", "M · ं"].map((pair) => <div key={pair}>{pair}</div>)}</dl>
    </details>
  </section>;
}