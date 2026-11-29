export type SeoSetting = {
  id: number;
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonical: string;
  robots: string;
  schemaJson: string;
  createdAt: string;
  updatedAt: string;
};

export const SEO_PATH_OPTIONS = [
  "/",
  "/engineered-wood",
  "/vinyl",
  "/vinyl-flooring",
  "/hardwood-flooring",
  "/laminate",
  "/solid-wood",
  "/tile",
  "/order-free-samples",
  "/about-us",
  "/contact-us",
  "/advice-hub",
  "/advice-hub/how-to-lay-laminate-flooring",
  "/installation",
  "/accessories",
  "/accessories/fit-your-floor/underlay",
  "/accessories/fit-your-floor/fitting-equipment",
  "/delivery",
  "/price-match-promise",
  "/sale",
  "/black-friday",
  "/sample-landing",
  "/trade-discounts",
  "/trade-registration",
  "/hold-your-stock",
  "/request-call-back",
  "/privacy-policy",
  "/terms-and-conditions",
  "/vf",
  "/engineered-flooring-kitchener",
  "/engineered-flooring-st-catharines",
];
