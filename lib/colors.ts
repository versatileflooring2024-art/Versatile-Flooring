export const COLOUR_GROUPS = ["White", "Grey", "Light", "Medium", "Dark"] as const;

export type ColourGroup = (typeof COLOUR_GROUPS)[number];

export const COLOR_SWATCHES: Record<string, string> = {
  White: "#F5F5F0",
  Grey: "#C8C8C8",
  Gray: "#C8C8C8",
  Light: "#F6F5DD",
  Natural: "#E6D8B5",
  Medium: "#B49E87",
  Dark: "#4E4526",
  Smoked: "#6B5B4B",
  Black: "#1F1F1F",
  Brown: "#7A5230",
  Beige: "#D9C7A3",
  Red: "#B04A3A",
  Green: "#6F8B5E",
  Blue: "#6F879C",
  Oak: "#C49A6C",
  Walnut: "#5D3A1A",
  Cream: "#F3E7C9",
  Blonde: "#E7C88A",
  Charcoal: "#36454F",
  Taupe: "#B39B84",
};

const GROUP_SWATCHES: Record<ColourGroup, string> = {
  White: COLOR_SWATCHES.White,
  Grey: COLOR_SWATCHES.Grey,
  Light: COLOR_SWATCHES.Light,
  Medium: COLOR_SWATCHES.Medium,
  Dark: COLOR_SWATCHES.Dark,
};

const NORMALIZED_SWATCHES = Object.fromEntries(
  Object.entries(COLOR_SWATCHES).map(([key, value]) => [key.toLowerCase(), value]),
);

type ColourSource = {
  name?: string;
  collection?: string;
  specs?: { label: string; value: string }[];
};

const GROUP_PATTERNS: Record<ColourGroup, RegExp> = {
  White: /white|ivory|snow|frost|pearl|alabaster|chalk|bone|oyster|coconut|calacatta/i,
  Grey: /grey|slate|ash|smoke|mist|fog|silver|concrete|dove|pewter|graphite|zinc/i,
  Light:
    /light|blonde|beige|sand|cream|natural|birch|gold|champagne|honey|wheat|linen|pale|vanilla|almond|oat|straw/i,
  Medium: /medium|brown|tan|taupe|chestnut|caramel|amber|terracotta|russet|cinnamon|copper|hazel/i,
  Dark: /dark|black|ebony|espresso|charcoal|smoked|coffee|chocolate|walnut|mahogany/i,
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/gray/g, "grey")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function groupsFromText(text: string): ColourGroup[] {
  const normalized = normalize(text);
  if (!normalized) return [];

  const found = new Set<ColourGroup>();
  for (const group of COLOUR_GROUPS) {
    if (GROUP_PATTERNS[group].test(normalized)) found.add(group);
  }

  return COLOUR_GROUPS.filter((group) => found.has(group));
}

function specValues(source: ColourSource, matcher: (label: string) => boolean): string[] {
  return (source.specs ?? [])
    .filter((spec) => matcher(spec.label.trim()))
    .map((spec) => spec.value)
    .filter(Boolean);
}

function collectGroups(values: (string | undefined)[]): ColourGroup[] {
  const found = new Set<ColourGroup>();
  for (const value of values) {
    for (const group of groupsFromText(value ?? "")) found.add(group);
  }
  return COLOUR_GROUPS.filter((group) => found.has(group));
}

export function detectColourGroups(source: ColourSource): ColourGroup[] {
  const direct = collectGroups(specValues(source, (label) => /^(colour|color)$/i.test(label)));
  if (direct.length) return direct;

  const named = collectGroups([source.name, source.collection]);
  if (named.length) return named;

  return collectGroups(
    specValues(source, (label) =>
      /^(colour group|color group|colour name|color name|product color|shade|tone)$/i.test(label),
    ),
  );
}

export function getColorSwatch(name: string): string | undefined {
  const key = name?.trim().toLowerCase();
  if (key && NORMALIZED_SWATCHES[key]) return NORMALIZED_SWATCHES[key];

  const [group] = detectColourGroups({ name });
  return group ? GROUP_SWATCHES[group] : undefined;
}
