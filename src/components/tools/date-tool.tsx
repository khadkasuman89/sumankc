import { useState } from "react";
import { ArrowRightLeft, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useI18n } from "@/lib/i18n";
import { NEPALI_MONTHS } from "@/lib/nepali-date";
import { BS_MONTH_NAMES, BS_YEARS, convertDate, numericDate, type CalendarDate } from "@/lib/tools/date-converter";
import { CopyButton } from "./copy-button";

export function DateTool() {
  const { lang } = useI18n();
  const ne = lang === "ne";
  const [direction, setDirection] = useState<"bs-ad" | "ad-bs">("bs-ad");
  const [year, setYear] = useState("2083");
  const [month, setMonth] = useState("1");
  const [day, setDay] = useState("1");
  const [result, setResult] = useState<CalendarDate | null>(null);
  const [error, setError] = useState(false);
  const clear = () => { setResult(null); setError(false); };
  const isBs = direction === "bs-ad";
  const months = isBs ? (ne ? NEPALI_MONTHS : BS_MONTH_NAMES) : Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(ne ? "ne-NP" : "en", { month: "long" }).format(new Date(2026, i, 1)));
  const range = `${BS_YEARS[0]}–${BS_YEARS[BS_YEARS.length - 1]} B.S.`;
  const resultText = result ? `${numericDate(result)} ${isBs ? "A.D." : "B.S."}` : "";
  return <section aria-labelledby="date-tool-title" className="rounded-lg border border-border bg-card p-5 sm:p-8">
    <CalendarDays className="h-6 w-6 text-primary" />
    <h2 id="date-tool-title" className="mt-4 font-display text-2xl font-semibold">{ne ? "मिति रूपान्तरण" : "Date converter"}</h2>
    <Tabs value={direction} onValueChange={(value) => {
      const next = value === "ad-bs" ? "ad-bs" : "bs-ad";
      if (result) { setYear(String(result.year)); setMonth(String(result.month)); setDay(String(result.day)); }
      else { setYear(next === "bs-ad" ? "2083" : "2026"); setMonth(next === "bs-ad" ? "1" : "4"); setDay(next === "bs-ad" ? "1" : "14"); }
      setDirection(next); clear();
    }} className="mt-6">
      <TabsList className="grid w-full grid-cols-2" aria-label={ne ? "रूपान्तरण दिशा" : "Conversion direction"}>
        <TabsTrigger value="bs-ad">B.S. → A.D.</TabsTrigger>
        <TabsTrigger value="ad-bs">A.D. → B.S.</TabsTrigger>
      </TabsList>
    </Tabs>
    <form className="mt-6" onSubmit={(event) => {
      event.preventDefault(); clear();
      try { setResult(convertDate({ year: Number(year), month: Number(month), day: Number(day) }, direction)); }
      catch { setError(true); }
    }}>
      <div className="grid grid-cols-[1fr_1.5fr_0.8fr] gap-3">
        <div className="space-y-2"><Label htmlFor="date-year">{ne ? "वर्ष" : "Year"}</Label><Input id="date-year" type="number" required value={year} onChange={(e) => { setYear(e.target.value); clear(); }} /></div>
        <div className="space-y-2"><Label htmlFor="date-month">{ne ? "महिना" : "Month"}</Label><Select value={month} onValueChange={(value) => { setMonth(value); clear(); }}><SelectTrigger id="date-month" className="w-full min-w-0"><SelectValue /></SelectTrigger><SelectContent>{months.map((name, i) => <SelectItem key={i} value={String(i + 1)}>{name}</SelectItem>)}</SelectContent></Select></div>
        <div className="space-y-2"><Label htmlFor="date-day">{ne ? "दिन" : "Day"}</Label><Input id="date-day" type="number" required value={day} onChange={(e) => { setDay(e.target.value); clear(); }} /></div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{ne ? "समर्थित पात्रो:" : "Calendar range:"} {range}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="submit"><ArrowRightLeft className="mr-2 h-4 w-4" />{ne ? "रूपान्तरण गर्नुहोस्" : "Convert date"}</Button>
        <Button type="button" variant="outline" onClick={() => {
          const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
          const ad = { year: Number(parts.find((p) => p.type === "year")?.value), month: Number(parts.find((p) => p.type === "month")?.value), day: Number(parts.find((p) => p.type === "day")?.value) };
          clear();
          try { const input = isBs ? convertDate(ad, "ad-bs") : ad; setYear(String(input.year)); setMonth(String(input.month)); setDay(String(input.day)); setResult(convertDate(input, direction)); } catch { setError(true); }
        }}>{ne ? "आज" : "Today"}</Button>
      </div>
    </form>
    {error && <p role="alert" className="mt-5 text-sm text-destructive">{ne ? "मान्य मिति प्रविष्ट गर्नुहोस्। मिति समर्थित पात्रोभित्र हुनुपर्छ।" : "Enter a valid date within the supported calendar range."}</p>}
    <div className="mt-6 min-h-32 border-t border-border pt-5" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="technical-label text-muted-foreground">{isBs ? "A.D. · Gregorian" : "B.S. · Bikram Sambat"}</span><CopyButton key={resultText} text={resultText} /></div>
      <p className="mt-3 font-mono text-2xl text-primary">{result ? numericDate(result) : "—"}</p>
      {result && <p className="mt-2 text-sm text-muted-foreground">{isBs ? new Intl.DateTimeFormat(ne ? "ne-NP" : "en", { dateStyle: "full" }).format(new Date(result.year, result.month - 1, result.day, 12)) : `${(ne ? NEPALI_MONTHS : BS_MONTH_NAMES)[result.month - 1]} ${result.day}, ${result.year}`}</p>}
    </div>
  </section>;
}