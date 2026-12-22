import { useState } from "react";
import { ArrowRightLeft, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import { convertEngineeringUnit, ENGINEERING_CATEGORIES, formatUnit } from "@/lib/tools/unit-converter";
import { UnitPicker } from "./unit-picker";
import { CopyButton } from "./copy-button";
export function EngineeringTool() {
  const { lang } = useI18n(); const ne = lang === "ne";
  const [categoryId, setCategoryId] = useState("length");
  const [fromId, setFromId] = useState("m"); const [toId, setToId] = useState("ft");
  const [input, setInput] = useState("1");
  const category = ENGINEERING_CATEGORIES.find((c) => c.id === categoryId)!;
  const from = category.units.find((u) => u.id === fromId)!; const to = category.units.find((u) => u.id === toId)!;
  let result = ""; let invalid = false;
  if (input.trim()) {
    try {
      const value = Number(input);
      result = formatUnit(convertEngineeringUnit(value, from, to, categoryId));
    } catch { invalid = true; }
  }
  const text = result ? `${result} ${ne ? to.ne : to.label}` : "";
  return <section aria-labelledby="engineering-tool-title" className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-8">
    <Ruler className="h-6 w-6 text-primary" /><h2 id="engineering-tool-title" className="mt-4 font-display text-2xl font-semibold">{ne ? "इन्जिनियरिङ एकाइ रूपान्तरण" : "Engineering unit converter"}</h2>
    <p className="mt-2 text-sm text-muted-foreground">{ne ? "लम्बाइ, क्षेत्रफल, आयतन, बल, चाप र थप।" : "Length, area, volume, force, pressure and more."}</p>
    <div className="mt-6 space-y-2"><Label htmlFor="engineering-category">{ne ? "वर्ग" : "Category"}</Label><Select value={categoryId} onValueChange={(id) => { const next = ENGINEERING_CATEGORIES.find((c) => c.id === id)!; setCategoryId(id); setFromId(next.units[0].id); setToId(next.units[1].id); }}><SelectTrigger id="engineering-category" className="w-full"><SelectValue /></SelectTrigger><SelectContent>{ENGINEERING_CATEGORIES.map((c) => <SelectItem key={c.id} value={c.id}>{ne ? c.ne : c.label}</SelectItem>)}</SelectContent></Select></div>
    <div className="mt-5 space-y-2"><Label htmlFor="engineering-value">{ne ? "मान" : "Value"}</Label><Input id="engineering-value" type="number" step="any" value={input} onChange={(e) => setInput(e.target.value)} /></div>
    <div className="mt-5 grid gap-4 sm:grid-cols-2"><UnitPicker id="engineering-from" label={ne ? "बाट" : "From unit"} units={category.units} value={fromId} onChange={setFromId} /><UnitPicker id="engineering-to" label={ne ? "मा" : "To unit"} units={category.units} value={toId} onChange={setToId} /></div>
    <Button type="button" variant="outline" className="mt-5" onClick={() => { setFromId(toId); setToId(fromId); }}><ArrowRightLeft className="mr-2 h-4 w-4" />{ne ? "एकाइ साट्नुहोस्" : "Swap units"}</Button>
    {invalid && <p role="alert" className="mt-4 text-sm text-destructive">{ne ? "मान्य संख्या प्रविष्ट गर्नुहोस्। तापक्रम परम शून्यभन्दा कम हुन सक्दैन।" : "Enter a finite number. Temperature cannot be below absolute zero."}</p>}
    <div className="mt-6 border-t border-border pt-5" aria-live="polite"><div className="flex items-center justify-between gap-2"><span className="technical-label text-muted-foreground">{ne ? "नतिजा" : "Result"}</span><CopyButton key={text} text={text} /></div><p data-testid="engineering-result" className="mt-3 break-all font-mono text-2xl text-primary">{result || "—"}</p><p className="mt-2 text-sm text-muted-foreground">{ne ? to.ne : to.label}</p></div>
  </section>;
}
