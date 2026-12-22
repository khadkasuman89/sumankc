export type Unit = { id: string; label: string; ne: string; factor: number; offset?: number };
export type UnitCategory = { id: string; label: string; ne: string; units: Unit[] };
const unit = (id: string, label: string, ne: string, factor: number): Unit => ({ id, label, ne, factor });
const SQ_FT = 0.09290304;
export const LAND_UNITS: Unit[] = [
  unit("ropani", "Ropani", "रोपनी", 5476 * SQ_FT),
  unit("aana", "Aana", "आना", 342.25 * SQ_FT),
  unit("paisa", "Paisa", "पैसा", 85.5625 * SQ_FT),
  unit("daam", "Daam", "दाम", 21.390625 * SQ_FT),
  unit("bigha", "Bigha", "बिघा", 72900 * SQ_FT),
  unit("kattha", "Kattha", "कट्ठा", 3645 * SQ_FT),
  unit("dhur", "Dhur", "धुर", 182.25 * SQ_FT),
  unit("m2", "Square metre (m²)", "वर्ग मिटर (m²)", 1),
  unit("ft2", "Square foot (ft²)", "वर्ग फिट (ft²)", SQ_FT),
  unit("acre", "Acre", "एकड", 43560 * SQ_FT),
  unit("hectare", "Hectare", "हेक्टर", 10000),
];
export const ENGINEERING_CATEGORIES: UnitCategory[] = [
  { id: "length", label: "Length", ne: "लम्बाइ", units: [unit("m", "Metre (m)", "मिटर (m)", 1), unit("mm", "Millimetre (mm)", "मिलिमिटर (mm)", .001), unit("cm", "Centimetre (cm)", "सेन्टिमिटर (cm)", .01), unit("km", "Kilometre (km)", "किलोमिटर (km)", 1000), unit("ft", "Foot (ft)", "फिट (ft)", .3048), unit("in", "Inch (in)", "इन्च (in)", .0254), unit("yd", "Yard (yd)", "यार्ड (yd)", .9144), unit("mi", "Mile (mi)", "माइल (mi)", 1609.344)] },
  { id: "area", label: "Area", ne: "क्षेत्रफल", units: [LAND_UNITS[7], LAND_UNITS[8], unit("mm2", "Square millimetre (mm²)", "वर्ग मिलिमिटर (mm²)", 1e-6), unit("km2", "Square kilometre (km²)", "वर्ग किलोमिटर (km²)", 1e6), LAND_UNITS[9], LAND_UNITS[10]] },
  { id: "volume", label: "Volume", ne: "आयतन", units: [unit("m3", "Cubic metre (m³)", "घन मिटर (m³)", 1), unit("ft3", "Cubic foot (ft³)", "घन फिट (ft³)", .028316846592), unit("l", "Litre (L)", "लिटर (L)", .001), unit("ml", "Millilitre (mL)", "मिलिलिटर (mL)", 1e-6), unit("gal", "US gallon (gal)", "अमेरिकी ग्यालन (gal)", .003785411784)] },
  { id: "mass", label: "Mass", ne: "द्रव्यमान", units: [unit("kg", "Kilogram (kg)", "किलोग्राम (kg)", 1), unit("g", "Gram (g)", "ग्राम (g)", .001), unit("t", "Metric tonne (t)", "मेट्रिक टन (t)", 1000), unit("lb", "Pound (lb)", "पाउन्ड (lb)", .45359237)] },
  { id: "force", label: "Force", ne: "बल", units: [unit("n", "Newton (N)", "न्युटन (N)", 1), unit("kn", "Kilonewton (kN)", "किलोन्युटन (kN)", 1000), unit("kgf", "Kilogram-force (kgf)", "किलोग्राम-बल (kgf)", 9.80665), unit("lbf", "Pound-force (lbf)", "पाउन्ड-बल (lbf)", 4.4482216152605)] },
  { id: "pressure", label: "Pressure / stress", ne: "चाप / प्रतिबल", units: [unit("pa", "Pascal (Pa)", "पास्कल (Pa)", 1), unit("kpa", "Kilopascal (kPa)", "किलोपास्कल (kPa)", 1000), unit("mpa", "Megapascal (MPa / N/mm²)", "मेगापास्कल (MPa / N/mm²)", 1e6), unit("bar", "Bar", "बार", 1e5), unit("psi", "Pound per square inch (psi)", "पाउन्ड प्रति वर्ग इन्च (psi)", 4.4482216152605 / .0254 ** 2), unit("kgfcm2", "kgf/cm²", "kgf/cm²", 98066.5)] },
  { id: "temperature", label: "Temperature", ne: "तापक्रम", units: [{ id: "c", label: "Celsius (°C)", ne: "सेल्सियस (°C)", factor: 1, offset: 273.15 }, { id: "f", label: "Fahrenheit (°F)", ne: "फरेनहाइट (°F)", factor: 5 / 9, offset: 273.15 - 32 * 5 / 9 }, unit("k", "Kelvin (K)", "केल्भिन (K)", 1)] },
  { id: "speed", label: "Speed", ne: "गति", units: [unit("ms", "Metres per second (m/s)", "मिटर प्रति सेकेन्ड (m/s)", 1), unit("kmh", "Kilometres per hour (km/h)", "किलोमिटर प्रति घण्टा (km/h)", 1 / 3.6), unit("mph", "Miles per hour (mph)", "माइल प्रति घण्टा (mph)", .44704), unit("fts", "Feet per second (ft/s)", "फिट प्रति सेकेन्ड (ft/s)", .3048)] },
  { id: "energy", label: "Energy", ne: "ऊर्जा", units: [unit("j", "Joule (J)", "जुल (J)", 1), unit("kj", "Kilojoule (kJ)", "किलोजुल (kJ)", 1000), unit("kwh", "Kilowatt-hour (kWh)", "किलोवाट-घण्टा (kWh)", 3600000)] },
  { id: "power", label: "Power", ne: "शक्ति", units: [unit("w", "Watt (W)", "वाट (W)", 1), unit("kw", "Kilowatt (kW)", "किलोवाट (kW)", 1000), unit("mw", "Megawatt (MW)", "मेगावाट (MW)", 1e6), unit("hp", "Mechanical horsepower (hp)", "मेकानिकल हर्सपावर (hp)", 745.6998715822702)] },
];
export function convertUnit(value: number, from: Unit, to: Unit): number {
  if (!Number.isFinite(value)) throw new Error("Enter a finite number.");
  const result = (value * from.factor + (from.offset ?? 0) - (to.offset ?? 0)) / to.factor;
  if (!Number.isFinite(result)) throw new Error("Value is too large.");
  return result;
}
export function convertEngineeringUnit(value: number, from: Unit, to: Unit, categoryId: string): number {
  if (categoryId === "temperature" && value * from.factor + (from.offset ?? 0) < -1e-10) throw new Error("Below absolute zero.");
  const result = convertUnit(value, from, to);
  return categoryId === "temperature" && Math.abs(result) < 1e-10 ? 0 : result;
}
export function landArea(values: number[], ids: string[]): number {
  return values.reduce((total, value, i) => {
    const u = LAND_UNITS.find((item) => item.id === ids[i]);
    if (!u || !Number.isFinite(value) || value < 0) throw new Error("Invalid land area.");
    const result = total + value * u.factor;
    if (!Number.isFinite(result)) throw new Error("Value is too large.");
    return result;
  }, 0);
}
export function formatUnit(value: number): string {
  if (value !== 0 && (Math.abs(value) < .000001 || Math.abs(value) >= 1e12)) return value.toExponential(6);
  return new Intl.NumberFormat("en", { maximumFractionDigits: 6 }).format(value);
}
