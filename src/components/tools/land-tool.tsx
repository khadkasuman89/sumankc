import { useState } from "react";
import { Map } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import { formatUnit, landArea, LAND_UNITS } from "@/lib/tools/unit-converter";
import { UnitPicker } from "./unit-picker";
import { CopyButton } from "./copy-button";
export function LandTool() {
  const { lang } = useI18n(); const ne = lang === "ne";
  const [system, setSystem] = useState("hill"); const [values, setValues] = useState(["1", "0", "0", "0"]); const [unitId, setUnitId] = useState("ft2");
  const ids = system === "hill" ? ["ropani", "aana", "paisa", "daam"] : system === "terai" ? ["bigha", "kattha", "dhur"] : [unitId];
  let area: number | null = null; let invalid = false;
  if (ids.every((_, i) => values[i]?.trim())) {
    try { area = landArea(ids.map((_, i) => Number(values[i])), ids); } catch { invalid = true; }
  }
  const results = area === null ? [] : LAND_UNITS.map((u) => ({ ...u, result: formatUnit(area! / u.factor) }));
  const text = results.map((u) => `${u.result} ${ne ? u.ne : u.label}`).join("\n");
  return <section aria-labelledby="land-tool-title" className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-8">
    <Map className="h-6 w-6 text-primary" /><h2 id="land-tool-title" className="mt-4 font-display text-2xl font-semibold">{ne ? "नेपाली जग्गा एकाइ रूपान्तरण" : "Nepali land unit converter"}</h2>
    <p className="mt-2 text-sm text-muted-foreground">{ne ? "रोपनी–आना–पैसा–दाम र बिघा–कट्ठा–धुर।" : "Ropani–Aana–Paisa–Daam and Bigha–Kattha–Dhur."}</p>
    <div className="mt-6 space-y-2"><Label htmlFor="land-system">{ne ? "इनपुट प्रणाली" : "Input system"}</Label><Select value={system} onValueChange={(value) => { setSystem(value); setValues(["1", "0", "0", "0"]); }}><SelectTrigger id="land-system" className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="hill">{ne ? "पहाडी · रोपनी प्रणाली" : "Hill · Ropani system"}</SelectItem><SelectItem value="terai">{ne ? "तराई · बिघा प्रणाली" : "Terai · Bigha system"}</SelectItem><SelectItem value="single">{ne ? "एकल एकाइ" : "Single unit"}</SelectItem></SelectContent></Select></div>
    {system === "single" && <div className="mt-5"><UnitPicker id="land-unit" label={ne ? "जग्गा एकाइ" : "Land unit"} units={LAND_UNITS} value={unitId} onChange={setUnitId} /></div>}
    <div className="mt-5 grid grid-cols-2 gap-3">{ids.map((id, i) => { const u = LAND_UNITS.find((item) => item.id === id)!; return <div key={id} className="min-w-0 space-y-2"><Label htmlFor={`land-${id}`}>{ne ? u.ne : u.label}</Label><Input id={`land-${id}`} type="number" min="0" step="any" value={values[i]} onChange={(e) => setValues((prev) => prev.map((v, j) => i === j ? e.target.value : v))} /></div>; })}</div>
    {invalid && <p role="alert" className="mt-4 text-sm text-destructive">{ne ? "शून्य वा धनात्मक मान्य संख्या प्रविष्ट गर्नुहोस्।" : "Enter finite, non-negative land measurements."}</p>}
    <div className="mt-6 border-t border-border pt-5" aria-live="polite"><div className="flex items-center justify-between gap-2"><span className="technical-label text-muted-foreground">{ne ? "सबै समकक्ष एकाइ" : "All equivalent units"}</span><CopyButton key={text} text={text} /></div>{results.length ? <dl className="mt-4 divide-y divide-border">{results.map((u) => <div key={u.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 py-2 text-sm"><dt className="text-muted-foreground">{ne ? u.ne : u.label}</dt><dd data-testid={`land-result-${u.id}`} className="break-all text-right font-mono text-primary">{u.result}</dd></div>)}</dl> : <p className="mt-4 text-muted-foreground">—</p>}</div>
    <details className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground"><summary className="cursor-pointer font-medium">{ne ? "आधार र सन्दर्भ" : "Conversion basis & reference"}</summary><p className="mt-3">1 Ropani = 16 Aana = 64 Paisa = 256 Daam = 5,476 ft².<br />1 Bigha = 20 Kattha = 400 Dhur = 72,900 ft².<br />1 ft² = 0.09290304 m².</p><a className="mt-3 inline-block underline" href="https://en.wikipedia.org/wiki/Nepalese_customary_units_of_measurement" target="_blank" rel="noopener noreferrer">{ne ? "नेपाली परम्परागत एकाइ सन्दर्भ" : "Nepalese customary units reference"}</a><p className="mt-3">{ne ? "नेपालका एकाइ प्रयोग गरिएका छन्; अन्य देशमा बिघा फरक हुन सक्छ। नतिजा ६ दशमलवसम्म देखाइन्छ। कानुनी प्रयोगका लागि लालपुर्जा र नापी कार्यालयसँग पुष्टि गर्नुहोस्।" : "Uses Nepal’s units; Bigha varies in other countries. Results display up to 6 decimal places. Verify legal land measurements against your Lalpurja and Survey Office records."}</p></details>
  </section>;
}
