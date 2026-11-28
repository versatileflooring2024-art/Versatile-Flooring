import { UnderlayCatalog } from "@/components/UnderlayCatalog";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/accessories/fit-your-floor/underlay",
    title: "Flooring Underlay",
    description:
      "When it comes to choosing your new floor, it can be easy to overlook the underlay. With a range of underlays to choose from, Versatile Flooring has you covered. Available in Oakville and online.",
    keywords: ["flooring underlay", "underlay Oakville", "floor accessories"],
  });
}

export default function UnderlayPage() {
  return <UnderlayCatalog />;
}
