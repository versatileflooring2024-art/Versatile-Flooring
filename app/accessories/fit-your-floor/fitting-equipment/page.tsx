import { FittingEquipmentCatalog } from "@/components/FittingEquipmentCatalog";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/accessories/fit-your-floor/fitting-equipment",
    title: "Fitting Equipment",
    description:
      "Shop our range of flooring fitting equipment, including feature strips and rubber mallets, for a professional finish.",
    keywords: ["flooring fitting equipment", "floor installation tools", "rubber mallet"],
  });
}

export default function FittingEquipmentPage() {
  return <FittingEquipmentCatalog />;
}
