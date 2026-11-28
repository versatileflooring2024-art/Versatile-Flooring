import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/vf",
    title: "VF",
    description: "Versatile Flooring trade portal.",
    keywords: ["Versatile Flooring", "trade portal"],
  });
}

export default function VfPage() {
  return <main className="min-h-[40vh] bg-white" />;
}
