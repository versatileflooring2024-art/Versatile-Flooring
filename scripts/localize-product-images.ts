import { createClient } from "@libsql/client";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outputDir = path.join(root, "public", "images", "products", "remote");
const client = createClient({ url: "file:data/products.db" });

const urlPattern = /https?:\/\/[^\s"'`<>]+/gi;
const imageUrlPattern = /https?:\/\/[^\s"'`<>]+?\.(?:jpe?g|png|webp|gif|avif)(?:\?[^\s"'`<>]*)?/gi;

function cleanUrl(url: string) {
  try {
    const parsed = new URL(url);
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return url;
  }
}

function localPathFor(url: string, ext: string) {
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 16);
  return `/images/products/remote/${hash}.${ext}`;
}

function extFromType(type: string, url: string) {
  const mime = type.split(";")[0].toLowerCase();
  const known: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif",
  };
  if (known[mime]) return known[mime];

  try {
    const ext = path.extname(new URL(url).pathname).replace(".", "").toLowerCase();
    if (["jpg", "jpeg", "png", "webp", "gif", "avif"].includes(ext)) {
      return ext === "jpeg" ? "jpg" : ext;
    }
  } catch {
    return "jpg";
  }

  return "jpg";
}

async function collectFiles(dir: string, extension: string) {
  const files: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(full, extension)));
    else if (entry.name.endsWith(extension)) files.push(full);
  }
  return files;
}

function collectImageUrlsFromValue(value: unknown, urls: Set<string>) {
  if (Array.isArray(value)) {
    for (const item of value) collectImageUrlsFromValue(item, urls);
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (
        (key === "images" || key === "image") &&
        typeof item === "string" &&
        /^https?:\/\//i.test(item)
      ) {
        urls.add(item);
      } else {
        collectImageUrlsFromValue(item, urls);
      }
    }
  }
}

async function main() {
  const urls = new Set<string>();

  const dbResult = await client.execute("SELECT images FROM products");
  for (const row of dbResult.rows) {
    try {
      for (const image of JSON.parse(String(row.images || "[]"))) {
        if (typeof image === "string" && /^https?:\/\//i.test(image)) urls.add(image);
      }
    } catch {
      continue;
    }
  }

  const productFile = path.join(root, "lib", "products.ts");
  const productSource = await readFile(productFile, "utf8");
  for (const match of productSource.match(urlPattern) ?? []) urls.add(match);

  const jsonFiles = await collectFiles(path.join(root, "scripts"), ".json");
  for (const file of jsonFiles) {
    const text = await readFile(file, "utf8");
    try {
      collectImageUrlsFromValue(JSON.parse(text), urls);
    } catch {
      continue;
    }
    for (const match of text.match(imageUrlPattern) ?? []) urls.add(match);
  }

  const sourceTsFiles = [
    ...(await collectFiles(path.join(root, "app"), ".ts")),
    ...(await collectFiles(path.join(root, "app"), ".tsx")),
    ...(await collectFiles(path.join(root, "components"), ".ts")),
    ...(await collectFiles(path.join(root, "components"), ".tsx")),
    ...(await collectFiles(path.join(root, "lib"), ".ts")),
    ...(await collectFiles(path.join(root, "lib"), ".tsx")),
    ...(await collectFiles(path.join(root, "scripts"), ".ts")),
  ];
  for (const file of sourceTsFiles) {
    const text = await readFile(file, "utf8");
    for (const match of text.match(imageUrlPattern) ?? []) urls.add(match);
  }

  const backupSuffix = ".bak-20261118-214750";
  const backupFiles = [
    ...(await collectFiles(path.join(root, "app"), backupSuffix)),
    ...(await collectFiles(path.join(root, "components"), backupSuffix)),
    ...(await collectFiles(path.join(root, "lib"), backupSuffix)),
    ...(await collectFiles(path.join(root, "scripts"), backupSuffix)),
  ];
  for (const file of backupFiles) {
    const text = await readFile(file, "utf8");
    for (const match of text.match(urlPattern) ?? []) {
      if (/\.(jpe?g|png|webp|gif|avif)$/i.test(new URL(match).pathname)) urls.add(match);
    }
  }

  await mkdir(outputDir, { recursive: true });
  const mapping = new Map<string, string>();
  const failed: string[] = [];
  const queue = [...urls];

  const worker = async () => {
    while (queue.length) {
      const url = queue.shift();
      if (!url) return;
      const hash = createHash("sha1").update(url).digest("hex").slice(0, 16);
      const candidates = [url, cleanUrl(url)];
      let downloaded = false;

      for (const candidate of [...new Set(candidates)]) {
        try {
          const origin = new URL(candidate).origin;
          const response = await fetch(candidate, {
            headers: {
              "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36",
              Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
              Referer: `${origin}/`,
            },
            signal: AbortSignal.timeout(30000),
          });
          if (!response.ok) continue;
          const type = response.headers.get("content-type") || "";
          if (!type.toLowerCase().startsWith("image/")) continue;
          const buffer = Buffer.from(await response.arrayBuffer());
          if (buffer.length < 128) continue;
          const ext = extFromType(type, candidate);
          const finalPath = path.join(outputDir, `${hash}.${ext}`);
          const webPath = localPathFor(url, ext);
          await writeFile(finalPath, buffer);
          mapping.set(url, webPath);
          downloaded = true;
          break;
        } catch {
          continue;
        }
      }

      if (!downloaded) failed.push(url);
    }
  };

  await Promise.all(Array.from({ length: 8 }, worker));
  console.log(`Downloaded ${mapping.size}/${urls.size} unique image URLs.`);
  if (failed.length) console.log(`Failed ${failed.length}: ${failed.slice(0, 10).join(", ")}`);

  if (!mapping.size) return;

  const products = await client.execute("SELECT slug, images FROM products");
  let dbUpdated = 0;
  for (const row of products.rows) {
    const original = String(row.images || "[]");
    let images: string[];
    try {
      images = JSON.parse(original);
    } catch {
      continue;
    }
    const next = images.map((image: string) => mapping.get(image) ?? image);
    const updated = JSON.stringify(next);
    if (updated !== original) {
      await client.execute({
        sql: "UPDATE products SET images = ? WHERE slug = ?",
        args: [updated, String(row.slug)],
      });
      dbUpdated++;
    }
  }

  const replaceUrls = (text: string) => {
    let result = text;
    for (const [url, local] of mapping) result = result.split(url).join(local);
    return result;
  };

  const rewrittenProductSource = replaceUrls(productSource);
  if (rewrittenProductSource !== productSource) {
    await writeFile(productFile, rewrittenProductSource);
  }

  let rewrittenJsonFiles = 0;
  for (const file of jsonFiles) {
    const original = await readFile(file, "utf8");
    const updated = replaceUrls(original);
    if (updated !== original) {
      await writeFile(file, updated);
      rewrittenJsonFiles++;
    }
  }

  let rewrittenBackupFiles = 0;
  for (const file of backupFiles) {
    const original = await readFile(file, "utf8");
    const updated = replaceUrls(original);
    if (updated !== original) {
      await writeFile(file, updated);
      rewrittenBackupFiles++;
    }
  }

  let rewrittenSourceTsFiles = 0;
  for (const file of [...new Set(sourceTsFiles)]) {
    if (file === productFile) continue;
    const original = await readFile(file, "utf8");
    const updated = replaceUrls(original);
    if (updated !== original) {
      await writeFile(file, updated);
      rewrittenSourceTsFiles++;
    }
  }

  const remaining = await client.execute("SELECT images FROM products");
  const stillExternal = remaining.rows.filter((row) =>
    /https?:\/\//i.test(String(row.images || "")),
  ).length;

  console.log(
    JSON.stringify(
      {
        uniqueUrls: urls.size,
        downloaded: mapping.size,
        failed: failed.length,
        dbProductsUpdated: dbUpdated,
        rewrittenProductSource: rewrittenProductSource !== productSource,
        rewrittenJsonFiles,
        rewrittenBackupFiles,
        rewrittenSourceTsFiles,
        dbProductsStillExternal: stillExternal,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
