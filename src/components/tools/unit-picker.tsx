import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import type { Unit } from "@/lib/tools/unit-converter";
export function UnitPicker({ id, label, value, units, onChange }: { id: string; label: string; value: string; units: Unit[]; onChange: (value: string) => void }) {
  const { lang } = useI18n();
  return <div className="min-w-0 space-y-2"><Label htmlFor={id}>{label}</Label><Select value={value} onValueChange={onChange}><SelectTrigger id={id} className="w-full min-w-0"><SelectValue /></SelectTrigger><SelectContent>{units.map((u) => <SelectItem key={u.id} value={u.id}>{lang === "ne" ? u.ne : u.label}</SelectItem>)}</SelectContent></Select></div>;
}
