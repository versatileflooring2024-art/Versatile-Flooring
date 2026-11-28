import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT = path.resolve(process.cwd(), "scripts/naf-vinyl.json");
const BASE_URL = "https://bbsflooring.ca";
const SLUGS_FILE = path.resolve(process.cwd(), "scripts/_naf_vinyl_slugs_filtered.txt");

const COLLECTION_META = [
  { match: /aqua-tile-7mm-spc-vinyl-tile/, name: "NAF - Aqua Tile 7mm SPC", construction: "SPC Vinyl Tile", installation: "Valinge 5G Click Lock", installationMethod: "Click Lock (Floating)", joiningMethod: "Valinge 5G Drop Lock", underpad: "1.5mm IXPE (HUSSSH) Attached", finish: "Ceramic UV", wearLayer: "20mil (0.5mm)", edge: "V-Groove", wearRating: "AC5", waterproof: "100% Waterproof", radiant: "Suitable up to 26?C", sound: "IIC 51dB", defaultDimensions: "7mm x 305mm x 610mm (12\" x 24\")", defaultSqftBox: "16.03 sqft/box" },
  { match: /aquaplus-select-7mm/, name: "NAF - Aquaplus Select 7mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.5mm Attached Underpad", wearLayer: "12mil", wearRating: "AC4", waterproof: "100% Waterproof" },
  { match: /aquaplus-platinum-9mm/, name: "NAF - Aquaplus Platinum 9mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.5mm Attached Underpad", wearLayer: "20mil", wearRating: "AC5", waterproof: "100% Waterproof" },
  { match: /aquaplus-gold-7mm/, name: "NAF - Aquaplus Gold 7mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.5mm Attached Underpad", wearLayer: "12mil", wearRating: "AC4", waterproof: "100% Waterproof" },
  { match: /aquaplus-silver-6mm/, name: "NAF - Aquaplus Silver 6mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.0mm Attached Underpad", wearLayer: "12mil", wearRating: "AC4", waterproof: "100% Waterproof" },
  { match: /aquaplus-bronze-5mm/, name: "NAF - Aquaplus Bronze 5mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.0mm Attached Underpad", wearLayer: "12mil", wearRating: "AC4", waterproof: "100% Waterproof" },
  { match: /classic-7mm-vinyl/, name: "NAF - Classic 7mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.5mm Attached Underpad", wearLayer: "12mil", wearRating: "AC4", waterproof: "100% Waterproof" },
  { match: /royal-8mm-vinyl/, name: "NAF - Royal 8mm", construction: "Vinyl Plank with Attached Underpad", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "1.5mm Attached Underpad", wearLayer: "20mil", wearRating: "AC5", waterproof: "100% Waterproof" },
  { match: /aqua-commercial-3mm-dry-back-vinyl-flooring/, name: "NAF - Aqua Commercial 3mm Dry Back", construction: "Luxury Dry-Back LVT (Virgin Materials)", installation: "Glue Down (Dry Back)", installationMethod: "Glue Down", underpad: "None (Dry Back)", wearLayer: "20mil (0.5mm)", edge: "Painted V-Groove Micro-Bevel", wearRating: "AC5", waterproof: "Water Resistant / Waterproof Surface" },
  { match: /aqua-commercial-5mm-dry-back-vinyl-flooring/, name: "NAF - Aqua Commercial 5mm Dry Back", construction: "Luxury Dry-Back LVT (Virgin Materials)", installation: "Glue Down (Dry Back)", installationMethod: "Glue Down", underpad: "None (Dry Back)", wearLayer: "20mil (0.5mm)", edge: "Painted V-Groove Micro-Bevel", wearRating: "AC5", waterproof: "Water Resistant / Waterproof Surface" },
  { match: /aqua-commercial-5mm-dry-back-vinyl-tile/, name: "NAF - Aqua Commercial 5mm Dry Back Tile", construction: "Luxury Vinyl Tile (LVT) Dry Back", installation: "Full-Spread Glue Down", installationMethod: "Glue Down", underpad: "None (Dry Back)", wearLayer: "20mil (0.5mm)", wearRating: "AC5", waterproof: "Water Resistant / Waterproof Surface" },
  { match: /aquawood-wpc-10mm/, name: "NAF - AquaWood WPC 10mm", construction: "WPC Vinyl Plank", installation: "Click Lock", installationMethod: "Click Lock (Floating)", underpad: "Attached Cork Underpad", wearLayer: "20mil", wearRating: "AC5", waterproof: "100% Waterproof" },
  { match: /aqualuuuz-5mm-loose-lay/, name: "NAF - AquaLuuuz 5mm Loose Lay", construction: "Loose Lay Vinyl Plank", installation: "Loose Lay (Friction-Grip Backing)", installationMethod: "Loose Lay", underpad: "Friction-Grip Backing (No Additional Underpad Required)", wearLayer: "20mil (0.5mm)", wearRating: "AC5", waterproof: "100% Waterproof" },
];

function decode(s) {
  return String(s ?? "")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8211;|&ndash;|–/g, "-")
    .replace(/&#176;|&deg;/g, "?")
    .replace(/\\\//g, "/")
    .replace(/\u00a0/g, " ")
    .trim();
}

function cleanText(s) {
  return decode(s)
    .replace(/\s+/g, " ")
    .replace(/\b5\.\s*G\b/gi, "5G")
    .replace(/\bFloor\.\s*Score\b/gi, "FloorScore")
    .replace(/\bIIC=51d\.\s*B\b/gi, "IIC 51dB")
    .replace(/\s*\|\s*/g, ". ")
    .replace(/\.+/g, ".")
    .replace(/\s+\./g, ".")
    .trim();
}

function titleCaseColour(slug) {
  const base = slug.split("-naf-")[0] || slug;
  return base.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}

function getCollection(slug) {
  return COLLECTION_META.find((c) => c.match.test(slug)) || {
    name: "NAF Vinyl", construction: "Vinyl Flooring", installation: "Click Lock",
    installationMethod: "See product details", underpad: "See product details", wearLayer: "See product details",
    wearRating: "See product details", waterproof: "Water Resistant",
  };
}

const LABELS = [
  "Construction", "Category", "Size", "Colour", "Color", "Species", "Thickness", "Wear Layer", "Core",
  "Underpad", "Dimensions", "Sqft/Box", "Click", "Click System", "Edge", "AC Rating", "Sound",
  "Sound Rating", "Radiant Heat", "Certification", "Finish", "Installation", "Commercial Rating",
  "Coverage", "Warranty", "Waterproof",
];

function parseDescriptionMap(desc) {
  let text = decode(desc).replace(/\s*\n\s*/g, " ").trim();
  const out = {};
  if (!text) return out;
  // unglue labels like "micro-bevelColour:" or "34.58Installation:"
  text = text.replace(/([a-z0-9\)\]%])(?=(Construction|Category|Size|Colour|Color|Species|Thickness|Wear Layer|Core|Underpad|Dimensions|Sqft\/Box|Click|Click System|Edge|AC Rating|Sound|Sound Rating|Radiant Heat|Certification|Finish|Installation|Commercial Rating|Coverage|Warranty|Waterproof)\s*:)/g, "$1. ");
  if (text.includes(" | ")) {
    for (const part of text.split(/\s*\|\s*/)) {
      const idx = part.indexOf(":");
      if (idx > -1) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
    }
    return out;
  }
  const positions = [];
  for (const label of LABELS) {
    const re = new RegExp("(?:^|[\\s.])(" + label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")\\s*:", "gi");
    let m;
    while ((m = re.exec(text))) {
      const idx = m.index + m[0].indexOf(m[1]);
      positions.push({ label, idx, len: m[1].length + 1 }); // include colon via slice logic below
    }
  }
  const byIdx = new Map();
  for (const p of positions) if (!byIdx.has(p.idx)) byIdx.set(p.idx, p);
  const found = [...byIdx.values()].sort((a,b)=>a.idx-b.idx);
  for (let i=0;i<found.length;i++) {
    const cur = found[i], next = found[i+1];
    // find ':' after label
    const colon = text.indexOf(":", cur.idx);
    if (colon === -1) continue;
    const val = text.slice(colon + 1, next ? next.idx : text.length).trim().replace(/[.\s]+$/, (m)=> m.includes(".")?".":"");
    if (val) out[cur.label] = val;
  }
  if (Object.keys(out).length === 0 && text !== "Premium vinyl flooring") out._raw = text;
  return out;
}

function getVal(map, ...keys) {
  for (const k of keys) {
    const found = Object.keys(map).find((x) => x.toLowerCase() === k.toLowerCase());
    if (found && map[found]) return String(map[found]).trim();
  }
  return null;
}

function parseDimParts(dimStr) {
  if (!dimStr) return {};
  const s = String(dimStr);
  const m = s.match(/([\d.]+)\s*mm\s*x\s*([\d.]+)\s*mm\s*x\s*([\d.]+)\s*mm/i);
  if (m) return { thickness: `${m[1]}mm`, widthMm: `${m[2]}mm`, lengthMm: `${m[3]}mm` };
  return {};
}

function normalizeDimensions(value) {
  if (!value) return null;
  let s = cleanText(value);
  if (/\bC\$|How many sq ft|\d+\s*sqft\s*?/i.test(s)) return null;
  const m = s.match(/([\d.]+\s*mm\s*x\s*[\d.]+\s*mm\s*x\s*[\d.]+\s*mm(?:\s*\([^)]+\))?)/i);
  if (m) return m[1].replace(/\s+/g, " ").trim();
  const m2 = s.match(/(\d+\"?\s*x\s*\d+\"?(?:\s*\([^)]+\))?)/i);
  if (m2 && /\d/.test(m2[1])) return m2[1].trim();
  return null;
}

function extractSqftBox(value) {
  if (!value) return null;
  if (/\bC\$|How many sq ft/i.test(String(value))) return null;
  const m = String(value).match(/([\d.]+)\s*(?:sq\.?\s*ft|sqft)/i);
  return m ? `${m[1]} sqft/box` : null;
}

function htmlToText(html) {
  return decode(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h\d|section)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

function scrapeFromHtml(html) {
  const text = htmlToText(html);
  const out = {};
  // prefer spec-like lines
  const specBlockMatch = text.match(/Specifications([\s\S]{0,2000}?)(?:Documents|Complete Your Project|Premium NAF|About This Product|$)/i);
  const scope = specBlockMatch ? specBlockMatch[1] : text;
  const grab = (re, src=scope) => { const m = re.exec(src); return m ? m[1].trim() : null; };
  out.Dimensions = grab(/(?:Dimensions?|Size)\s*[:\n]\s*([^\n]{5,80})/i);
  out.Thickness = grab(/Thickness\s*[:\n]\s*([^\n]{2,30})/i);
  out["Wear Layer"] = grab(/Wear Layer\s*[:\n]\s*([^\n]{2,40})/i);
  out["Sqft/Box"] = grab(/(?:Sq\.?\s*ft\s*\/\s*Box|Coverage(?: per box)?|Sqft\/Box)\s*[:\n]\s*([^\n]{2,40})/i);
  out.Finish = grab(/Finish\s*[:\n]\s*([^\n]{2,40})/i);
  out.Edge = grab(/(?:Edge(?: Detail| Profile)?|V-?Groove)\s*[:\n]\s*([^\n]{2,40})/i);
  out.Installation = grab(/Installation(?: Method)?\s*[:\n]\s*([^\n]{2,60})/i);
  out.Underpad = grab(/(?:Attached )?Underpad\s*[:\n]\s*([^\n]{2,60})/i);
  out["AC Rating"] = grab(/(?:AC Rating|Wear Rating|Commercial Rating)\s*[:\n]\s*([^\n]{2,20})/i);
  out.Sound = grab(/(?:Sound Rating|Sound)\s*[:\n]\s*([^\n]{2,30})/i);
  out["Radiant Heat"] = grab(/Radiant Heat\s*[:\n]\s*([^\n]{2,60})/i);
  out.Warranty = grab(/Warranty\s*[:\n]\s*([^\n]{2,80})/i);
  out.Certification = grab(/Certification\s*[:\n]\s*([^\n]{2,60})/i);
  // sanitize
  for (const k of Object.keys(out)) {
    const v = out[k];
    if (!v) continue;
    if (/\bC\$|How many sq ft|Enter room|Add 1 Box|Order a free sample/i.test(v)) out[k] = null;
  }
  if (!out.Dimensions) {
    const m = scope.match(/([\d.]+\s*mm\s*x\s*[\d.]+\s*mm\s*x\s*[\d.]+\s*mm(?:\s*\([^)]+\))?)/i) || text.match(/([\d.]+\s*mm\s*x\s*[\d.]+\s*mm\s*x\s*[\d.]+\s*mm(?:\s*\([^)]+\))?)/i);
    if (m) out.Dimensions = m[1];
  }
  return out;
}

function buildParsed(slug, descMap, coll, scraped) {
  const pick = (...keys) => {
    const d = getVal(descMap, ...keys);
    if (d) return d;
    const s = getVal(scraped, ...keys);
    if (s) return s;
    return null;
  };
  let colour = getVal(descMap, "Colour", "Color") || titleCaseColour(slug);
  const speciesRaw = getVal(descMap, "Species");
  let construction = coll.construction;
  const descConstruction = getVal(descMap, "Construction", "Category", "Core");
  if (descConstruction) {
    const cleanedC = descConstruction.replace(/\s*(Colour|Thickness|Wear Layer|Dimensions|Sqft\/Box|Installation|Commercial Rating|Finish|Edge|Underpad|Click|Core)\s*:.*$/i, "").trim();
    if (cleanedC && cleanedC.length < 120) construction = cleanedC;
  }
  let thickness = pick("Thickness");
  let dimensions = normalizeDimensions(pick("Dimensions", "Size", "Dimension")) || coll.defaultDimensions || null;
  let wearLayer = pick("Wear Layer") || coll.wearLayer;
  let sqftBox = extractSqftBox(pick("Sqft/Box", "Coverage")) || coll.defaultSqftBox || null;
  let finish = pick("Finish") || coll.finish || null;
  let edge = pick("Edge") || coll.edge || null;
  let underpad = pick("Underpad") || coll.underpad;
  let installation = pick("Installation") || coll.installation;
  let click = pick("Click", "Click System") || coll.joiningMethod || null;
  let wearRating = pick("AC Rating", "Commercial Rating") || coll.wearRating;
  let sound = pick("Sound", "Sound Rating") || coll.sound || null;
  let radiant = pick("Radiant Heat") || coll.radiant || null;
  let cert = pick("Certification");
  let warranty = pick("Warranty");
  let waterproof = pick("Waterproof") || coll.waterproof;

  if (speciesRaw) {
    if (/\bmm\b|vinyl|underpad|wpc|spc|lvt/i.test(speciesRaw)) {
      if (!thickness) { const tm = speciesRaw.match(/([\d.]+)\s*mm/i); if (tm) thickness = `${tm[1]}mm`; }
      const um = speciesRaw.match(/\(([^)]*underpad[^)]*)\)/i) || speciesRaw.match(/w\/\s*underpad\s*\(?([^)]+)\)?/i);
      if (um) underpad = cleanText(um[1].replace(/^w\/\s*/i, ""));
      const cleanedSpecies = cleanText(speciesRaw).replace(/\s*Colour:.*/i, "").trim();
      if (construction === coll.construction && cleanedSpecies.length < 120) construction = cleanedSpecies;
    }
  }

  const dimParts = parseDimParts(dimensions);
  if (!thickness && dimParts.thickness) thickness = dimParts.thickness;
  if (!thickness) { const tm = slug.match(/(\d+(?:-\d+)?)mm/); if (tm) thickness = `${tm[1].replace("-", ".")}mm`; }
  if (!dimensions && dimParts.thickness) dimensions = `${dimParts.thickness} x ${dimParts.widthMm} x ${dimParts.lengthMm}`;
  if (dimensions) dimensions = dimensions.replace(/\s+/g, " ").trim();

  let installationMethod = coll.installationMethod || installation;
  let joiningMethod = null;
  const instStr = String(installation || "");
  const clickStr = String(click || "");
  if (/glue|dry back/i.test(instStr)) { installationMethod = "Glue Down"; joiningMethod = null; }
  else if (/loose lay/i.test(instStr)) { installationMethod = "Loose Lay"; joiningMethod = null; }
  else if (/click|float|valinge|5g|drop lock|uniclic/i.test(instStr + " " + clickStr)) {
    installationMethod = coll.installationMethod || "Click Lock (Floating)";
    if (/valinge|5g|drop lock|uniclic/i.test(clickStr) || /valinge|5g|drop lock|uniclic/i.test(instStr)) joiningMethod = cleanText(clickStr || (instStr.match(/valinge.*|5g.*|drop lock.*/i)||[])[0] || "") || coll.joiningMethod || null;
    else joiningMethod = coll.joiningMethod || null;
  }
  // fix known bad scrape
  if (/How many sq ft|Enter room/i.test(String(installation))) installation = coll.installation;
  if (/How many sq ft|Enter room/i.test(String(installationMethod))) installationMethod = coll.installationMethod || coll.installation;

  const fix = (v)=> v==null?null:cleanText(v);
  return {
    colour: fix(colour), construction: fix(construction), thickness: fix(thickness),
    width: dimParts.widthMm || null, length: dimParts.lengthMm || null, dimensions: fix(dimensions),
    wearLayer: fix(wearLayer), sqftBox: fix(sqftBox), finish: fix(finish), edge: fix(edge),
    underpad: fix(underpad), installation: fix(installation), installationMethod: fix(installationMethod),
    joiningMethod: fix(joiningMethod), wearRating: fix(wearRating), sound: fix(sound), radiant: fix(radiant),
    cert: fix(cert), warranty: fix(warranty), waterproof: fix(waterproof),
  };
}

function addSpec(specs, seen, label, value) {
  if (value == null) return;
  let v = String(value).replace(/\s+/g, " ").trim();
  if (!v || v === "null" || v === "undefined" || v === "Premium vinyl flooring") return;
  if (/\bC\$|How many sq ft|Enter room|Order a free sample/i.test(v)) return;
  if (v.length > 160 && /Colour:|Thickness:|Wear Layer:/i.test(v)) return;
  const key = label.toLowerCase();
  if (seen.has(key)) return;
  seen.add(key);
  specs.push({ label, value: v });
}

function buildSpecs({ slug, name, coll, parsed, price, inStock }) {
  const specs = []; const seen = new Set();
  addSpec(specs, seen, "Brand", "NAF Flooring");
  addSpec(specs, seen, "Collection", coll.name);
  addSpec(specs, seen, "Colour", parsed.colour);
  addSpec(specs, seen, "Category", "Luxury Vinyl (LVT)");
  addSpec(specs, seen, "Construction", parsed.construction);
  addSpec(specs, seen, "Thickness", parsed.thickness);
  addSpec(specs, seen, "Width", parsed.width);
  addSpec(specs, seen, "Length", parsed.length);
  addSpec(specs, seen, "Dimensions", parsed.dimensions);
  addSpec(specs, seen, "Wear Layer", parsed.wearLayer);
  addSpec(specs, seen, "Finish", parsed.finish);
  addSpec(specs, seen, "Texture", parsed.texture);
  addSpec(specs, seen, "Edge Detail", parsed.edgeDetail);
  addSpec(specs, seen, "SQFT Per Box", parsed.sqftPerBox);
  addSpec(specs, seen, "Underpad", parsed.underpad);
  addSpec(specs, seen, "Installation", parsed.installation);
  addSpec(specs, seen, "Installation Method", parsed.installationMethod);
  addSpec(specs, seen, "Joining Method", parsed.joiningMethod);
  addSpec(specs, seen, "Radiant Heat", parsed.radiantHeat);
  addSpec(specs, seen, "Wear Rating", parsed.wearRating);
  addSpec(specs, seen, "Waterproof", parsed.waterproof);
  addSpec(specs, seen, "Certifications", parsed.certifications);
  addSpec(specs, seen, "Availability", inStock ? "In Stock" : "Out of Stock");
  addSpec(specs, seen, "Price", `$${price.toFixed(2)}/sqft`);
  return specs;
}

function buildDescription(name, coll, parsed, inStock, rawDesc, descMap) {
  const raw = cleanText(rawDesc);
  const structured = Object.keys(descMap).length >= 3 || /\b(Colour|Thickness|Wear Layer|Dimensions)\s*:/i.test(raw);
  if (structured || (raw && raw !== "Premium vinyl flooring" && raw.length > 40)) {
    const parts = [];
    parts.push(`${name} by NAF Flooring (${coll.name}) is a ${String(parsed.construction || coll.construction).toLowerCase()} in ${parsed.colour || "a selected finish"}.`);
    if (parsed.dimensions || parsed.thickness) parts.push(`Format: ${[parsed.thickness, parsed.dimensions].filter(Boolean).join(", ")}.`);
    if (parsed.wearLayer) parts.push(`Wear layer: ${parsed.wearLayer}.`);
    if (parsed.underpad) parts.push(`Underpad/backing: ${parsed.underpad}.`);
    if (parsed.installation) parts.push(`Installation: ${parsed.installation}${parsed.joiningMethod ? ` (${parsed.joiningMethod})` : ""}.`);
    if (parsed.waterproof) parts.push(`${parsed.waterproof}.`);
    if (parsed.finish) parts.push(`Finish: ${parsed.finish}.`);
    if (parsed.edge) parts.push(`Edge detail: ${parsed.edge}.`);
    if (parsed.sqftBox) parts.push(`Coverage: ${parsed.sqftBox}.`);
    if (parsed.wearRating) parts.push(`Wear rating: ${parsed.wearRating}.`);
    if (parsed.sound) parts.push(`Sound rating: ${parsed.sound}.`);
    if (parsed.radiant) parts.push(`Radiant heat: ${parsed.radiant}.`);
    if (parsed.warranty) parts.push(`Warranty: ${parsed.warranty}.`);
    if (!inStock) parts.push("Currently out of stock; contact BBS Flooring for availability.");
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }
  const parts = [];
  parts.push(`${name} by NAF Flooring is part of the ${coll.name} collection.`);
  if (parsed.dimensions || parsed.thickness) parts.push(`This ${String(parsed.construction||"vinyl flooring").toLowerCase()} features ${[parsed.thickness, parsed.dimensions].filter(Boolean).join(" and ")}.`);
  if (parsed.wearLayer) parts.push(`It includes a ${parsed.wearLayer} wear layer for everyday durability.`);
  if (parsed.underpad) parts.push(`Underpad/backing: ${parsed.underpad}.`);
  if (parsed.installation) parts.push(`Installation: ${parsed.installation}${parsed.joiningMethod ? ` with ${parsed.joiningMethod}` : ""}.`);
  if (parsed.sqftBox) parts.push(`Coverage: ${parsed.sqftBox}.`);
  if (!inStock) parts.push("Currently out of stock; contact BBS Flooring for availability.");
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function buildFeatures(parsed, coll) {
  const features = [];
  if (parsed.waterproof) features.push(parsed.waterproof);
  if (parsed.installation) features.push(`${parsed.installation} installation`);
  if (parsed.joiningMethod) features.push(`${parsed.joiningMethod} joining system`);
  if (parsed.wearLayer) features.push(`${parsed.wearLayer} wear layer`);
  if (parsed.dimensions) features.push(`Size: ${parsed.dimensions}`);
  else if (parsed.thickness) features.push(`${parsed.thickness} thickness`);
  if (parsed.sqftBox) features.push(`${parsed.sqftBox} coverage`);
  if (parsed.underpad) features.push(`Underpad: ${parsed.underpad}`);
  if (parsed.finish) features.push(`${parsed.finish} finish`);
  if (parsed.edge) features.push(`${parsed.edge} edge detail`);
  if (parsed.wearRating) features.push(`Wear rating: ${parsed.wearRating}`);
  return [...new Set(features.filter(Boolean))].slice(0, 10);
}

function extractJsonLdProduct(html) {
  const marker = '"@type":"Product"';
  let idx = html.indexOf(marker);
  while (idx !== -1) {
    const ctx = html.lastIndexOf('{"@context"', idx);
    const start = (ctx !== -1 && idx - ctx < 20000) ? ctx : html.lastIndexOf("{", idx);
    let depth = 0, end = -1, inStr = false, esc = false;
    for (let i = start; i < html.length; i++) {
      const ch = html[i];
      if (inStr) { if (esc) esc = false; else if (ch === "\\") esc = true; else if (ch === '"') inStr = false; continue; }
      if (ch === '"') inStr = true;
      else if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
    }
    if (end !== -1) {
      try {
        const obj = JSON.parse(html.slice(start, end));
        if (obj && (obj["@type"] === "Product" || (Array.isArray(obj["@type"]) && obj["@type"].includes("Product")))) return obj;
      } catch {}
    }
    idx = html.indexOf(marker, idx + marker.length);
  }
  return null;
}

async function fetchHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36", Accept: "text/html,application/xhtml+xml" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function main() {
  const slugs = (await fs.readFile(SLUGS_FILE, "utf8")).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const records = [];
  for (let i=0;i<slugs.length;i++) {
    const slug = slugs[i];
    const url = `${BASE_URL}/products/${slug}`;
    try {
      const html = await fetchHtml(url);
      const product = extractJsonLdProduct(html) || {};
      const name = decode(product.name || slug.replace(/-/g, " "));
      const price = parseFloat(product?.offers?.price || "0") || 0;
      const availability = String(product?.offers?.availability || "");
      const inStock = !/OutOfStock/i.test(availability);
      const image = decode(product?.image || "");
      const rawDesc = decode(product?.description || "");
      const coll = getCollection(slug);
      const descMap = parseDescriptionMap(rawDesc);
      const scraped = scrapeFromHtml(html);
      const parsed = buildParsed(slug, descMap, coll, scraped);
      if (!parsed.colour) parsed.colour = titleCaseColour(slug);
      const description = buildDescription(name, coll, parsed, inStock, rawDesc, descMap);
      const specs = buildSpecs({ slug, name, coll, parsed, price, inStock });
      const features = buildFeatures(parsed, coll);
      const longDescription = `${description}\n\nSpecifications:\n${specs.map(s=>`- ${s.label}: ${s.value}`).join("\n")}`;
      records.push({ slug, name, collection: coll.name, category: "Luxury Vinyl (LVT)", price, was: null, badge: inStock ? "New" : "Sold Out", description, longDescription, images: [], specs, features, relatedSlugs: [] });
      console.log(`[${i+1}/${slugs.length}] ${slug} $${price} ${inStock?"in":"out"}`);
    } catch (e) {
      console.error(`FAIL ${slug}: ${e.message}`);
      records.push({ slug, name: slug, collection: "NAF Vinyl", category: "Luxury Vinyl (LVT)", price: 0, was: null, badge: "Error", description: `Failed to fetch: ${e.message}`, longDescription: "", images: [], specs: [], features: [], relatedSlugs: [], _error: e.message });
    }
  }
  const ok = records.filter(r=>!r._error);
  const byCollection = new Map();
  for (const r of ok) { const arr = byCollection.get(r.collection)||[]; arr.push(r.slug); byCollection.set(r.collection, arr); }
  for (const r of ok) r.relatedSlugs = (byCollection.get(r.collection)||[]).filter(s=>s!==r.slug).slice(0,8);
  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2), "utf8");
  const errs = records.filter(r=>r._error);
  console.log(`Wrote ${records.length} records (${ok.length} ok, ${errs.length} errors) to ${OUTPUT}`);
  if (errs.length) console.log(errs.map(e=>`${e.slug}: ${e._error}`).join("\n"));
}

main().catch(e=>{ console.error(e); process.exitCode=1; });
