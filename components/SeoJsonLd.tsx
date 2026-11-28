import { headers } from "next/headers";
import { getSeoSetting } from "@/lib/api/seo.functions";
import { defaultStructuredData, serializeJsonLd } from "@/lib/seo-schema";

export async function SeoJsonLd() {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") ?? "/";
  const setting = await getSeoSetting({ data: { path: pathname } });

  let customSchemas: unknown[] = [];
  if (setting?.schemaJson?.trim()) {
    try {
      const parsed: unknown = JSON.parse(setting.schemaJson);
      customSchemas = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      customSchemas = [];
    }
  }

  const schemas = [...defaultStructuredData(pathname), ...customSchemas];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemas) }}
    />
  );
}
