import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function CopyButton({ text }: { text: string }) {
  const { lang } = useI18n();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const label = lang === "ne" ? "प्रतिलिपि बनाउनुहोस्" : "Copy result";
  return <div className="flex items-center gap-2">
    <span role="status" className="text-xs text-muted-foreground">{status === "copied" ? (lang === "ne" ? "प्रतिलिपि भयो" : "Copied") : status === "failed" ? (lang === "ne" ? "पाठ छानेर प्रतिलिपि गर्नुहोस्" : "Select the text to copy it") : ""}</span>
    <Button type="button" variant="outline" size="icon" title={label} aria-label={label} disabled={!text} onClick={async () => {
      try { await navigator.clipboard.writeText(text); setStatus("copied"); } catch { setStatus("failed"); }
    }}>{status === "copied" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}</Button>
  </div>;
}