"use client";

import { useEffect, useMemo, useState, type DragEvent } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Copy,
  Eye,
  Image as ImageIcon,
  LayoutTemplate,
  Monitor,
  Plus,
  Redo2,
  Save,
  Smartphone,
  Tablet,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";

type BlockType = "hero" | "text" | "image" | "cta" | "features" | "faq" | "testimonial" | "spacer" | "divider" | "button" | "gallery" | "list" | "video" | "stats" | "steps" | "icon-grid" | "logo-strip" | "promo-banner" | "contact-card" | "trust-bar" | "comparison" | "notice" | "product-card" | "product-grid" | "swatches" | "split" | "before-after" | "benefits" | "service-area" | "feature-table" | "quote-cta" | "sample-cta" | "room-inspiration" | "care-guide" | "install-timeline" | "material-selector" | "room-matrix" | "faq-accordion" | "caption-gallery" | "appointment-cta" | "prep-checklist" | "floor-anatomy";
type InnerElementType = "heading" | "text" | "image" | "button" | "container" | "columns";
type InnerElement = { id: string; type: InnerElementType; content: string; imageUrl?: string; link?: string; children?: InnerElement[]; columns?: InnerElement[][]; direction?: "column" | "row"; justify?: "start" | "center" | "end" | "between"; alignItems?: "start" | "center" | "end" | "stretch"; gap?: number; padding?: number; alignSelf?: "auto" | "start" | "center" | "end" | "stretch"; width?: "auto" | "full" | "half" | "third"; marginTop?: number; marginBottom?: number; marginLeft?: number; marginRight?: number; paddingTop?: number; paddingBottom?: number; paddingLeft?: number; paddingRight?: number; backgroundColor?: string; textColor?: string; borderColor?: string; fontSize?: number; borderRadius?: number; fontWeight?: "normal" | "medium" | "semibold" | "bold"; textAlign?: "left" | "center" | "right" };
type PageBlock = {
  id: string;
  type: BlockType;
  title: string;
  body: string;
  imageUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
  background: string;
  textColor: string;
  align: "left" | "center";
  paddingY?: number;
  contentWidth?: "narrow" | "normal" | "wide";
  buttonBackground?: string;
  buttonColor?: string;
  imageUrls?: string;
  headingSize?: number;
  bodySize?: number;
  radius?: number;
  children?: InnerElement[];
};

const STORAGE_KEY = "vf-visual-builder-draft-v1";
const editablePages = [
  { path: "/", name: "Homepage" },
  { path: "/vinyl-flooring", name: "Vinyl Flooring" },
  { path: "/engineered-flooring", name: "Engineered Flooring" },
  { path: "/engineered-wood", name: "Engineered Wood" },
  { path: "/laminate", name: "Laminate Flooring" },
  { path: "/solid-wood", name: "Solid Wood Flooring" },
  { path: "/vinyl", name: "Vinyl Collection" },
  { path: "/installation", name: "Installation" },
  { path: "/about-us", name: "About Us" },
  { path: "/contact-us", name: "Contact Us" },
  { path: "/request-call-back", name: "Request a Call Back" },
  { path: "/trade-registration", name: "Trade Registration" },
  { path: "/trade-discounts", name: "Trade Discounts" },
  { path: "/sale", name: "Sale" },
];
const starterBlocks: PageBlock[] = [
  {
    id: "hero-1",
    type: "hero",
    title: "Beautiful floors. Better living.",
    body: "Discover quality vinyl, laminate and hardwood flooring with expert advice and professional installation in Oakville and Burlington.",
    buttonText: "Book a Free Home Estimate",
    buttonUrl: "/get-quote",
    background: "#18221f",
    textColor: "#ffffff",
    align: "left",
    paddingY: 80,
    contentWidth: "normal",
    buttonBackground: "#ffffff",
    buttonColor: "#263b32",
  },
  {
    id: "features-1",
    type: "features",
    title: "Why choose Versatile Flooring?",
    body: "A better flooring experience, from choosing your floor to the final installation.",
    background: "#f5f4f0",
    textColor: "#202723",
    align: "center",
    paddingY: 64,
  },
  {
    id: "text-1",
    type: "text",
    title: "Find the right floor for your home",
    body: "Explore practical, stylish flooring options with guidance from our flooring team. Get help comparing finishes, colours and performance before you decide.",
    background: "#ffffff",
    textColor: "#202723",
    align: "left",
    paddingY: 64,
    contentWidth: "normal",
  },
  {
    id: "cta-1",
    type: "cta",
    title: "Ready to transform your space?",
    body: "Talk with our flooring experts and arrange a free in-home estimate.",
    buttonText: "Get a Free Estimate",
    buttonUrl: "/get-quote",
    background: "#a83d2b",
    textColor: "#ffffff",
    align: "center",
    paddingY: 64,
    buttonBackground: "#ffffff",
    buttonColor: "#263b32",
  },
];

const blockNames: Record<BlockType, string> = {
  hero: "Hero banner",
  text: "Text section",
  image: "Image section",
  cta: "Call to action",
  features: "Feature cards",
  faq: "FAQ section",
  testimonial: "Customer testimonial",
  spacer: "Spacer",
  divider: "Divider",
  button: "Button",
  gallery: "Image gallery",
  list: "Bullet list",
  video: "Video",
  stats: "Statistics",
  steps: "Process steps",
  "icon-grid": "Icon feature grid",
  "logo-strip": "Brand logo strip",
  "promo-banner": "Promotional banner",
  "contact-card": "Contact card",
  "trust-bar": "Trust bar",
  comparison: "Flooring comparison",
  notice: "Notice / callout",
  "product-card": "Product highlight card",
  "product-grid": "Curated product grid",
  swatches: "Flooring colour swatches",
  split: "Image and text split",
  "before-after": "Before & after gallery",
  benefits: "Benefits checklist",
  "service-area": "Service area strip",
  "feature-table": "Feature comparison table",
  "quote-cta": "Estimate request banner",
  "sample-cta": "Free sample callout",
  "room-inspiration": "Room inspiration grid",
  "care-guide": "Floor care guide",
  "install-timeline": "Installation timeline",
  "material-selector": "Flooring decision guide",
  "room-matrix": "Room suitability guide",
  "faq-accordion": "Expandable FAQ list",
  "caption-gallery": "Photo gallery with captions",
  "appointment-cta": "Book a consultation banner",
  "prep-checklist": "Before installation checklist",
  "floor-anatomy": "Floor construction explainer",
};

function makeBlock(type: BlockType): PageBlock {
  const id = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const defaults: Record<BlockType, Omit<PageBlock, "id" | "type">> = {
    hero: { title: "Your new headline", body: "Add a short introduction for your visitors.", buttonText: "Get started", buttonUrl: "/get-quote", background: "#18221f", textColor: "#ffffff", align: "left", paddingY: 80, contentWidth: "normal", buttonBackground: "#ffffff", buttonColor: "#263b32" },
    text: { title: "Section heading", body: "Write your section content here. Keep it clear, useful and easy to scan.", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 64, contentWidth: "normal" },
    image: { title: "Show your flooring", body: "Add a short caption to support this image.", imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 64, contentWidth: "wide" },
    cta: { title: "Let's find your perfect floor", body: "Speak with our team about your project.", buttonText: "Book a free estimate", buttonUrl: "/get-quote", background: "#a83d2b", textColor: "#ffffff", align: "center", paddingY: 64, contentWidth: "normal", buttonBackground: "#ffffff", buttonColor: "#263b32" },
    features: { title: "The Versatile difference", body: "Professional advice, great selection and dependable installation.", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 64, contentWidth: "wide" },
    faq: { title: "Frequently asked questions", body: "How do I choose the right flooring? Our team can help you compare durability, style, maintenance and budget.", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 64, contentWidth: "normal" },
    testimonial: { title: "A great experience from start to finish", body: "The team made choosing our new floors easy. The installation was professional and the finished result looks fantastic.", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 64, contentWidth: "normal" },
    spacer: { title: "Spacer", body: "48", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 32, contentWidth: "wide" },
    divider: { title: "Section divider", body: "", background: "#ffffff", textColor: "#d1d5db", align: "left", paddingY: 24, contentWidth: "wide" },
    button: { title: "Call to action", body: "Speak with our flooring team.", buttonText: "Get a free estimate", buttonUrl: "/get-quote", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 32, contentWidth: "normal", buttonBackground: "#263b32", buttonColor: "#ffffff" },
    gallery: { title: "Our flooring inspiration", body: "A selection of beautiful flooring ideas.", imageUrls: "", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 64, contentWidth: "wide" },
    list: { title: "Why homeowners choose us", body: ["Wide selection of flooring options", "Professional installation", "Helpful expert advice", "Free in-home estimates"].join("\n"), background: "#ffffff", textColor: "#202723", align: "left", paddingY: 48, contentWidth: "normal" },
    video: { title: "See the Versatile Flooring difference", body: "https://www.youtube.com/embed/ScMzIvxBSi4", background: "#18221f", textColor: "#ffffff", align: "center", paddingY: 64, contentWidth: "wide" },
    stats: { title: "Flooring expertise you can count on", body: "350+|Flooring options\nOakville|& Burlington\nFree|In-home estimates\nExpert|Installation team", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" },
    steps: { title: "Your flooring project, made simple", body: "1|Choose your favourites\n2|Get expert advice\n3|Book your installation\n4|Enjoy your new floors", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 64, contentWidth: "wide" },
    "icon-grid": { title: "Everything you need for better floors", body: "01|Wide product selection\n02|Helpful flooring experts\n03|Professional installation\n04|Free in-home estimates", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 64, contentWidth: "wide" },
    "logo-strip": { title: "Quality brands. Trusted flooring.", body: "TORLYS\nNAF\nEGGER\nTOUCAN\nWODEN", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 40, contentWidth: "wide" },
    "promo-banner": { title: "Ready for a flooring upgrade?", body: "Get expert advice and a free in-home estimate for your project.", buttonText: "Get a Free Estimate", buttonUrl: "/get-quote", background: "#263b32", textColor: "#ffffff", align: "left", paddingY: 32, contentWidth: "wide", buttonBackground: "#ffffff", buttonColor: "#263b32" },
    "contact-card": { title: "Talk to a flooring expert", body: "Oakville & Burlington\nBook a free in-home estimate\nVisit our showroom or contact our team for help choosing your floor.", buttonText: "Contact Us", buttonUrl: "/contact-us", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "normal", buttonBackground: "#263b32", buttonColor: "#ffffff" },
    "trust-bar": { title: "The Versatile Flooring promise", body: "Expert guidance\nQuality flooring\nProfessional installation\nCustomer-first service", background: "#18221f", textColor: "#ffffff", align: "center", paddingY: 28, contentWidth: "wide" },
    comparison: { title: "Find the right flooring for your space", body: "Vinyl|Water-resistant and easy care\nLaminate|Stylish and practical\nEngineered hardwood|Natural wood character\nSolid hardwood|Timeless real-wood beauty", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 64, contentWidth: "wide" },
    notice: { title: "A better flooring experience starts here", body: "Ask our team about samples, product options and installation.", buttonText: "Explore Flooring", buttonUrl: "/vinyl-flooring", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 24, contentWidth: "wide", buttonBackground: "#263b32", buttonColor: "#ffffff" },
    "product-card": { title: "Explore a flooring favourite", body: "Collection|Engineered hardwood\nStyle|Natural oak look\nFinish|Matte and low sheen\nUse|Living rooms and bedrooms", imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", buttonText: "Explore this collection", buttonUrl: "/engineered-flooring", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 48, contentWidth: "normal", buttonBackground: "#263b32", buttonColor: "#ffffff" },
    "product-grid": { title: "Explore selected flooring collections", body: "Waterproof vinyl|Easy-care styles for busy homes\nEngineered hardwood|Natural wood character\nLaminate|Practical designs for everyday living", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" },
    swatches: { title: "Find your perfect floor colour", body: "Warm oak|#b58b62\nNatural beige|#d5c2a2\nSoft grey|#a7aaa8\nDeep walnut|#654b3b\nLight maple|#e0c99e", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" },
    split: { title: "Beautiful flooring, thoughtfully selected", body: "Compare textures, tones and finishes with help from our flooring team. We make it easier to choose a floor that suits your space.", imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85", buttonText: "Explore flooring", buttonUrl: "/vinyl-flooring", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 64, contentWidth: "wide", buttonBackground: "#263b32", buttonColor: "#ffffff" },
    "before-after": { title: "See the difference new flooring can make", body: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85\nhttps://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" },
    benefits: { title: "A smoother flooring project", body: "Get help comparing flooring materials and finishes\nExplore samples before making a decision\nReceive guidance for your rooms and lifestyle\nArrange professional installation", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "normal" },
    "service-area": { title: "Proudly serving local homeowners", body: "Oakville\nBurlington\nMississauga\nMilton", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 36, contentWidth: "wide" },
    "feature-table": { title: "Compare flooring features", body: "Water resistance|Easy maintenance|Natural wood look\nVinyl|Varies by product|Yes|Design options\nLaminate|Varies by product|Easy care|Wood-look styles\nEngineered hardwood|Follow care guidance|Natural wood veneer|Real wood character", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "wide" },
    "quote-cta": { title: "Let’s plan your flooring project", body: "Tell us about your rooms and the flooring you have in mind. Our team can help arrange the next step.", buttonText: "Request a Free Estimate", buttonUrl: "/get-quote", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 48, contentWidth: "normal", buttonBackground: "#ffffff", buttonColor: "#263b32" },
    "room-inspiration": { title: "Find inspiration for every room", body: "Living room|Warm, welcoming tones\nKitchen|Practical, easy-care surfaces\nBedroom|Comfortable, calming finishes\nBasement|Explore suitable flooring options", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" },
    "care-guide": { title: "Keep your floors looking their best", body: "Daily care|Remove loose dirt with a soft broom or vacuum\nSpills|Wipe promptly using a suitable cleaner\nFurniture|Use protective pads where appropriate\nProduct guidance|Always follow the flooring manufacturer’s care instructions", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "normal" },
    "install-timeline": { title: "A clear path to your new floors", body: "01|Discuss your rooms and flooring preferences\n02|Review samples and product options\n03|Confirm site preparation and scheduling\n04|Installation and final walkthrough", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "wide" },
    "material-selector": { title: "Which flooring should you explore?", body: "Vinyl|Consider areas where moisture resistance matters\nLaminate|Explore practical wood-look designs\nEngineered hardwood|Consider the look and feel of real wood\nSolid hardwood|Explore classic natural hardwood character", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "wide" },
    "room-matrix": { title: "Match flooring to your room", body: "Living areas|Compare comfort, style and everyday wear\nKitchen|Review product-specific water and care guidance\nBedrooms|Explore colours and finishes for a calm feel\nBasements|Check product and subfloor suitability first", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "wide" },
    "faq-accordion": { title: "Your flooring questions, answered", body: "How do I choose a floor?|Start with the room, your preferred look and care requirements.\nCan I see samples?|Contact our team to ask about available samples.\nDo you install flooring?|Ask us about professional installation for your project.\nHow should I maintain it?|Follow the care instructions for your specific flooring product.", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "normal" },
    "caption-gallery": { title: "Explore flooring styles and finishes", body: "Warm natural tones\nClean contemporary spaces\nClassic wood character\nLight and airy interiors", imageUrls: "", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" },
    "appointment-cta": { title: "Let’s talk about your flooring project", body: "Share your plans with our team and get help exploring flooring options for your home.", buttonText: "Book a Consultation", buttonUrl: "/contact-us", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 48, contentWidth: "normal", buttonBackground: "#ffffff", buttonColor: "#263b32" },
    "prep-checklist": { title: "Getting ready for installation", body: "Confirm the rooms and areas included in the project\nDiscuss furniture and access arrangements\nAsk about subfloor preparation requirements\nReview product-specific acclimation instructions\nConfirm the installation schedule with the team", background: "#ffffff", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "normal" },
    "floor-anatomy": { title: "What makes up a flooring system?", body: "Wear surface|The visible surface designed for everyday use\nCore or wood layers|The central construction varies by flooring type\nUnderlayment|Used where specified for the product and subfloor\nSubfloor|The prepared base that supports the finished floor", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 56, contentWidth: "wide" },
    "sample-cta": { title: "See the colour in your own home", body: "Ask our team about available flooring samples and compare finishes in your space.", buttonText: "Ask About Samples", buttonUrl: "/contact-us", background: "#f5f4f0", textColor: "#202723", align: "left", paddingY: 40, contentWidth: "wide", buttonBackground: "#263b32", buttonColor: "#ffffff" },
  };
  return { id, type, ...defaults[type] };
}


function getPageStarterBlocks(path: string): PageBlock[] {
  const make = (type: BlockType, values: Partial<PageBlock>): PageBlock => ({ ...makeBlock(type), ...values });
  const pageLayouts: Record<string, PageBlock[]> = {
    "/": [
      make("hero", { title: "END OF SEASON SALE", body: "SAVE UP TO 70% on selected lines. Discover quality flooring for your home and shop selected collections.", buttonText: "Shop now", buttonUrl: "/sale", background: "#f5f0e7", textColor: "#202723", align: "center", imageUrl: "/images/floor-bg.webp", paddingY: 72 }),
      make("trust-bar", { title: "Affordable Floors, Luxury Experience", body: "Free XL Samples Next Day\n250+ Floors to Choose From\nUnbeatable Price Match Promise\n187,000+ Happy Homes", background: "#ffffff", textColor: "#202723", paddingY: 32 }),
      make("promo-banner", { title: "BLACK FRIDAY SALE — SAVE UP TO 70% ON SELECTED LINES", body: "Explore selected flooring offers and find a style that suits your home.", buttonText: "Shop now", buttonUrl: "/sale", background: "#171717", textColor: "#ffffff", align: "center", paddingY: 32 }),
      make("product-grid", { title: "Find your Versatile Flooring", body: "Your dream floor starts here. Take a look through our flooring types below.\nEngineered Wood|Real wood character and lasting performance\nVinyl Flooring|Practical, easy-care flooring options\nLaminate|Stylish everyday flooring\nSolid Wood|Timeless real hardwood", background: "#ffffff", textColor: "#202723", paddingY: 56, contentWidth: "wide" }),
      make("split", { title: "Floors that age beautifully, season after season.", body: "Made for living. Every plank is hand-selected from sustainable European forests and finished with natural oils to bring out the grain. Built to last decades — not seasons.", imageUrl: "/images/floor-bg.webp", buttonText: "Order Free Samples", buttonUrl: "/order-free-samples", background: "#202723", textColor: "#ffffff", paddingY: 56 }),
      make("gallery", { title: "Our Floors, Your Homes", body: "Check out these floors looking right at home in your photos. From solid and engineered wood flooring to luxury laminates, we're presenting our floors styled by you.", imageUrls: "/images/HE6004-jade_jpg.webp\n/images/VER103-udors2_jpg.webp\n/images/HE6004-horseshoe_jpg.webp\n/images/HE1196-roselea_jpg.webp\n/images/EC3188-victorian_jpg.webp\n/images/EO2121-studio9_jpg.webp\n/images/PAR404-housetour_jpg.webp", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" }),
      make("testimonial", { title: "Versatile Flooring Reviews", body: "Excellent ★★★★★ 5.0 on Google. Read what homeowners say about their flooring projects and experience with our team.", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56 }),
      make("quote-cta", { title: "Book a free flooring consultation", body: "Tell us a little about your project and our flooring experts will call you with tailored recommendations, free samples and honest next steps.\nFree expert advice|No obligation, no pressure.\nTailored recommendations|Based on your room and style.", buttonText: "Book a Free Consultation", buttonUrl: "/get-quote", background: "#263b32", textColor: "#ffffff", paddingY: 64 }),
      make("sample-cta", { title: "Get flooring inspiration and offers", body: "Stay inspired with flooring trends, offers and styling tips.", buttonText: "Get Free Samples", buttonUrl: "/order-free-samples", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 40 }),
    ],
    "/vinyl-flooring": [
      // Imported from the real /vinyl-flooring page component order and copy.
      make("promo-banner", { title: "Black Friday Sale upto 60% off", body: "Black Friday Sale upto 60% off", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 16 }),
      make("gallery", { title: "Awards and local recognition", body: "Original award and accreditation artwork from the live page.", imageUrls: "/images/asw.webp\n/images/aa.webp", background: "#ffffff", paddingY: 28, contentWidth: "wide" }),
      make("image", { title: "Vinyl flooring promotion", body: "Original promotional artwork used on the live page.", imageUrl: "/images/lplp.webp", background: "#ffffff", paddingY: 16, contentWidth: "wide" }),
      make("hero", { title: "Oakville's Five Star Flooring Company", body: "Call (289) 242-0798 now to book your no-obligation appointment.", buttonText: "Call Experts", buttonUrl: "tel:+12892420798", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 40 }),
      make("product-grid", { title: "Vinyl Flooring", body: "Explore our live vinyl flooring collection. Product cards on the original page are populated dynamically from the flooring catalogue.\nOrder Free Sample|Explore product samples and collection details.", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" }),
      make("steps", { title: "Bring Your Flooring Vision to Life", body: "01|FREE home estimate\n02|FREE measuring and layout services\n03|Latest technology and selection of flooring styles\n04|Seamless installation", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" }),
      make("text", { title: "The Latest in Flooring Trends At a Fraction of the Cost!", body: "Explore the latest flooring styles and options with help from the Versatile Flooring team. Our experts can guide you through the selection and planning process.", background: "#ffffff", textColor: "#202723", paddingY: 56 }),
      make("comparison", { title: "Seamless Installation — peace of mind for a lifetime!", body: "Planning|Complimentary in-home measurement and layout\nSelection|The latest technology and a wide selection of flooring styles\nInstallation|Professional flooring installation by experienced installers", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("testimonial", { title: "Reviews For Versatile Flooring", body: "Average customer rating: 5/5. The live page also displays customer review highlights and reputation information.", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56 }),
      make("testimonial", { title: "5/5 Google Reviews", body: "“Best Decision for My Home Flooring” — We had the best experience with Versatile Flooring.", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56 }),
      make("list", { title: "What Would You Like Your New Floor To Do For You?", body: "Elevate your living space\nTransform rooms into iconic masterpieces of modern luxury\nIncrease the lifetime value of your property\nMake your home look and feel like a peaceful oasis", background: "#ffffff", textColor: "#202723", paddingY: 56 }),
      make("features", { title: "A Toolkit of Solutions At Your Disposal", body: "Wood Refinishing|Restore your floor’s luster with scratch- and stain-resistant hardwood refinishing.\nWood Repair|Our expert installers can repair cupped, crowned, cracked, warped or damaged floors.\nVinyl Flooring|Stylish, durable and affordable vinyl flooring.\nLaminate Flooring|Waterproof laminate options for kitchens, bathrooms, basements and entryways.\nFlooring Installation|Experienced professional flooring installers.", background: "#f5f4f0", textColor: "#202723", paddingY: 56, contentWidth: "wide" }),
      make("split", { title: "Premium Flooring Solutions? It’s Our Specialty", body: "At Versatile Flooring, we specialize in high-quality flooring solutions that blend style, durability, and affordability. We offer hardwood, laminate, vinyl, and tile options.\n\nA flooring expert will bring samples, help you pick the right floors, measure your rooms, and give you an all-inclusive estimate.\n\nServing the Greater Toronto Area since 2013, our team is locally owned, highly rated, and ready to help.", imageUrl: "/images/specialty-image.jpg", buttonText: "Request A Consultation", buttonUrl: "#banner__bottom", background: "#ffffff", textColor: "#202723", paddingY: 56 }),
      make("product-grid", { title: "Our Products", body: "We Carry the Latest and Greatest Styles\nVinyl Flooring|Explore our vinyl flooring collection\nLaminate Flooring|Explore our laminate flooring collection\nEngineered Hardwood Flooring|Discover engineered hardwood styles\nWater Resistance Flooring|Ask about water-resistant flooring options", background: "#f5f4f0", textColor: "#202723", paddingY: 56, contentWidth: "wide" }),
      make("logo-strip", { title: "Our Local Flooring Partners, Brands, and Technologies", body: "Tosca\nPolyflor\nMont Royal\nFloordi\nTaiga\n1867\nAnd much more!", background: "#ffffff", textColor: "#202723", paddingY: 40, contentWidth: "wide" }),
      make("testimonial", { title: "Trusted Flooring Store", body: "Take a look at our recent flooring projects — beautiful results and happy customers every time! We are locally owned and highly rated. Our team brings samples, helps you pick the right floors, measures your rooms, and gives you an all-inclusive estimate.", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("testimonial", { title: "Our Many Satisfied Clients", body: "“Best Decision for My Home Flooring” We had the best experience with Versatile Flooring.", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56 }),
      make("contact-card", { title: "Proudly Serving the Greater Metropolitan Toronto Area", body: "Give us a call today!\n(289) 242-0798\n2-1144, Speers Rd, Oakville, ON, L6L 2X4, Canada", buttonText: "Get directions", buttonUrl: "https://www.google.com/maps?q=1144+Speers+Rd+Unit+2,+Oakville,+ON+L6L+2X4", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("quote-cta", { title: "Begin Your Versatile Flooring Journey With A Complimentary Estimate", body: "Get $350 worth of Fittes products with your new flooring order over $5,000. Schedule your free in-home consultation today. Offer is only applicable for qualifying orders. Call (289) 242-0798.", buttonText: "Request a Free Estimate", buttonUrl: "/get-quote", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 56 }),
    ],
    "/engineered-flooring": [
      // Imported from app/engineered-flooring/page.tsx and its generated sections.
      make("promo-banner", { title: "Black Friday Sale upto 60% off", body: "Black Friday Sale upto 60% off", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 16 }),
      make("gallery", { title: "Awards and local recognition", body: "Original award artwork displayed on the live engineered flooring page.", imageUrls: "/images/asw.webp\n/images/aa.webp", background: "#ffffff", paddingY: 28, contentWidth: "wide" }),
      make("image", { title: "Engineered wood flooring promotion", imageUrl: "/images/lplp.webp", background: "#ffffff", paddingY: 16, contentWidth: "wide" }),
      make("hero", { title: "Oakville's Five Star Flooring Company", body: "Call (289) 242-0798 now to book your no-obligation appointment.", buttonText: "Call Experts", buttonUrl: "tel:+12892420798", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 40 }),
      make("product-grid", { title: "Engineered Flooring", body: "Explore our engineered wood flooring collection. Product cards are populated dynamically from the flooring catalogue.\nOrder Free Sample|Explore samples and collection details.", background: "#ffffff", textColor: "#202723", paddingY: 56, contentWidth: "wide" }),
      make("steps", { title: "Bring Your Flooring Vision to Life", body: "01|FREE home estimate\n02|FREE measuring and layout services\n03|Latest technology and selection of flooring styles\n04|Seamless installation", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56, contentWidth: "wide" }),
      make("text", { title: "The Latest in Flooring Trends At a Fraction of the Cost!", body: "Discover the latest engineered wood flooring trends, styles and finishes with help from our flooring specialists.", background: "#ffffff", textColor: "#202723", paddingY: 56 }),
      make("comparison", { title: "Seamless Installation — peace of mind for a lifetime!", body: "Planning|Complimentary in-home measurement and layout\nSelection|The latest technology and a wide selection of flooring styles\nInstallation|Professional flooring installation by experienced installers", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("testimonial", { title: "Reviews For Versatile Flooring", body: "Customer review highlights and reputation information from the original page.", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56 }),
      make("testimonial", { title: "5/5 Google Reviews", body: "We had the best experience with Versatile Flooring.\nAspasia Wright|Home Owner Oakville\nJuan R. Hill|Home Owner Oakville\nMarcus|Studio", background: "#f5f4f0", textColor: "#202723", align: "center", paddingY: 56 }),
      make("list", { title: "What Would You Like Your New Floor To Do For You?", body: "Elevate your living space\nTransform rooms into iconic masterpieces of modern luxury\nIncrease the lifetime value of your property\nMake your home look and feel like a peaceful oasis", background: "#ffffff", textColor: "#202723", paddingY: 56 }),
      make("features", { title: "A Toolkit of Solutions At Your Disposal", body: "Wood Refinishing|Restore your floor’s luster with scratch- and stain-resistant hardwood refinishing.\nWood Repair|Our expert installers can repair cupped, crowned, cracked, warped or damaged floors.\nEngineered Wood Flooring|Explore engineered hardwood styles and finishes.\nLaminate Flooring|Explore durable laminate flooring options.\nFlooring Installation|Experienced professional flooring installers.", background: "#f5f4f0", textColor: "#202723", paddingY: 56, contentWidth: "wide" }),
      make("split", { title: "Premium Flooring Solutions? It’s Our Specialty", body: "At Versatile Flooring, we specialize in high-quality flooring solutions that blend style, durability, and affordability.\n\nA flooring expert will bring samples, help you pick the right floors, measure your rooms, and give you an all-inclusive estimate.\n\nServing the Greater Toronto Area since 2013, our team is locally owned, highly rated, and ready to help.", imageUrl: "/images/specialty-image.jpg", buttonText: "Request A Consultation", buttonUrl: "#banner__bottom", background: "#ffffff", textColor: "#202723", paddingY: 56 }),
      make("product-grid", { title: "Our Products", body: "We Carry the Latest and Greatest Styles\nEngineered Wood Flooring|Discover engineered hardwood styles\nVinyl Flooring|Explore our vinyl flooring collection\nLaminate Flooring|Explore our laminate flooring collection\nWater Resistance Flooring|Ask about water-resistant flooring options", background: "#f5f4f0", textColor: "#202723", paddingY: 56, contentWidth: "wide" }),
      make("logo-strip", { title: "Our Local Flooring Partners, Brands, and Technologies", body: "Tosca\nPolyflor\nMont Royal\nFloordi\nTaiga\n1867\nAnd much more!", background: "#ffffff", textColor: "#202723", paddingY: 40, contentWidth: "wide" }),
      make("testimonial", { title: "Trusted Flooring Store", body: "Take a look at our recent flooring projects — beautiful results and happy customers every time! Visit our Oakville showroom or call (289) 242-0798.", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("testimonial", { title: "Our Many Satisfied Clients", body: "Aspasia Wright|Home Owner Oakville\nJuan R. Hill|Home Owner Oakville\nMarcus|Studio\nAmandeep|Boutique", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 56 }),
      make("service-area", { title: "Proudly Serving the Greater Metropolitan Toronto Area", body: "Oakville\nBurlington\nMississauga\nKitchener\nNiagara Falls\nSt. Catharines\nHamilton\nMilton\nGeorgetown\nEtobicoke", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("quote-cta", { title: "Begin Your Versatile Flooring Journey With A Complimentary Estimate", body: "Get $350 worth of Fittes products with your new flooring order over $5,000. Schedule your free in-home consultation today. Offer is only applicable for qualifying orders. Call (289) 242-0798.", buttonText: "Request a Free Estimate", buttonUrl: "/get-quote", background: "#263b32", textColor: "#ffffff", align: "center", paddingY: 56 }),
    ],
    "/engineered-wood": [
      make("hero", { title: "Engineered Wood Flooring", body: "Real oak veneer over a multi-layer core — the natural beauty of solid wood, with the stability to handle modern homes and underfloor heating.", buttonText: "Enquire Now", buttonUrl: "/get-quote", imageUrl: "/images/floor-bg.jpg", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("product-grid", { title: "Explore Engineered Wood Collections", body: "Northernest|Explore the collection\nVermont|Explore the collection\nElite|Explore the collection\nGrand Chateau|Explore the collection\nAura Collection|Explore the collection", background: "#ffffff", paddingY: 56 }),
      make("comparison", { title: "Choose your engineered wood floor", body: "Wood species|White oak, European oak, hickory and maple\nFinish|Wire brushed, smooth and lacquered options\nInstallation|Nail down, glue down and click lock options\nWear layer|Compare product-specific specifications", background: "#f5f4f0", paddingY: 48 }),
      make("faq-accordion", { title: "Engineered Wood FAQs", body: "Can engineered wood be used with underfloor heating?|Yes — most of our engineered floors are UFH-compatible. Look for the UFH badge on the product page.\nHow thick is the real-wood top layer?|Wear layers range from 2mm to 6mm. Thicker layers can be sanded and refinished multiple times.\nWhat's the difference between oiled and lacquered?|Oiled finishes soak into the grain for a natural matte look; lacquered finishes sit on top for a harder, more uniform surface.", background: "#ffffff", paddingY: 48 }),
      make("quote-cta", { title: "Find your engineered wood floor", body: "Speak with our team about collections, finishes and installation.", buttonText: "Enquire Now", buttonUrl: "/get-quote" }),
    ],
    "/laminate": [
      make("hero", { title: "Laminate Flooring", body: "Hard-wearing, easy to install, and incredible value. Modern laminate looks remarkably close to the real thing — at a fraction of the price.", buttonText: "Explore Laminate", buttonUrl: "#products", imageUrl: "/images/cat-laminate.jpg", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("comparison", { title: "Find the right laminate", body: "Colour|White, grey, light, medium and dark\nStyle|Wood effect, herringbone, chevron, parquet and tile\nFeatures|Waterproof and water-resistant options\nThickness|8mm, 10mm and 12mm options\nRoom suitability|Kitchen, bathroom, living room and hallway — check product-specific suitability", background: "#ffffff", paddingY: 48 }),
      make("product-grid", { title: "Explore Laminate Flooring", body: "Grizzly|Versatile laminate\nMulga Oak|Versatile laminate\nMerida|Laminate flooring\nLunaflora|Plastic laminate\nGlacier|Laminate flooring\nMeteor|Laminate flooring", background: "#f5f4f0", paddingY: 56 }),
      make("faq-accordion", { title: "Laminate Flooring FAQs", body: "How long does laminate last?|A quality AC4–AC5 laminate can last 15–25 years in a domestic home with normal wear and the right underlay.\nCan laminate go in a bathroom?|Only waterproof laminate ranges are suitable for bathrooms — look for the Aqua-Resist badge.\nDo I need underlay?|The right underlay improves acoustics, comfort and longevity. Acoustic, damp-proof and UFH-compatible options are available.", background: "#ffffff", paddingY: 48 }),
      make("quote-cta", { title: "Find the right laminate floor", body: "Ask our flooring experts about styles, waterproof options and installation.", buttonText: "Get a Free Estimate", buttonUrl: "/get-quote" }),
    ],
    "/solid-wood": [
      make("hero", { title: "Solid Wood Flooring", body: "A single piece of hardwood through and through. Sandable, refinishable, and engineered by nature to age beautifully for generations.", buttonText: "Enquire Now", buttonUrl: "/get-quote", imageUrl: "/images/bn.png", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("comparison", { title: "Explore Solid Wood Options", body: "Wood species|Red oak, maple and yellow birch\nStyle|Single plank and parquet\nFinish|Semi-gloss and smooth options\nInstallation|Nail-down installation\nPlank widths|2 1/4, 3 1/4, 4, 4 1/4 and 5 inch options", background: "#ffffff", paddingY: 48 }),
      make("product-grid", { title: "Solid Hardwood Collections", body: "Mont Royal|Solid hardwood flooring\nWickham Domestic|Canadian solid hardwood flooring", background: "#f5f4f0", paddingY: 56 }),
      make("faq-accordion", { title: "Solid Wood Flooring FAQs", body: "Can solid wood go over underfloor heating?|Generally no — solid wood reacts too much to temperature changes. Choose engineered wood for UFH.\nHow often will I need to refinish?|Depending on traffic, refinishing may be needed every 10–15 years. Solid floors can be sanded and refinished multiple times.\nDoes solid wood need to acclimatise?|Yes — allow 7 to 14 days in the room so it can stabilise to the temperature and humidity of your home.", background: "#ffffff", paddingY: 48 }),
      make("quote-cta", { title: "Find your solid hardwood floor", body: "Talk with our team about Canadian hardwood collections, finishes and installation.", buttonText: "Enquire Now", buttonUrl: "/get-quote" }),
    ],
    "/about-us": [
      make("hero", { title: "About Versatile Flooring", body: "We are passionate about transforming spaces with flooring solutions that combine timeless craftsmanship and modern innovation. Proudly serving Canada, we offer high-quality flooring products designed to suit every style, need and budget. From elegant hardwood to durable engineered wood, our floors elevate the beauty and comfort of your space.", background: "#f5f0e7", textColor: "#202723", imageUrl: "/images/green-flow-600.webp", paddingY: 64 }),
      make("text", { title: "Our Mission", body: "At Versatile Flooring, our mission is to deliver exceptional flooring solutions that blend quality, style and sustainability. We aim to enhance the beauty and functionality of every space while providing superior customer service and expert guidance. By combining innovative technology with traditional craftsmanship, we strive to create flooring products that exceed expectations and reflect each customer's unique style.", background: "#ffffff", paddingY: 48 }),
      make("text", { title: "Our Vision", body: "Our vision is to be the leading flooring provider in Canada, recognized for innovation, quality and sustainability. We aspire to transform spaces and enrich lives with versatile flooring solutions that blend beauty and functionality, while fostering a greener, more stylish future.", background: "#f5f4f0", paddingY: 48 }),
      make("features", { title: "Our Values", body: "Natural Beauty|Flooring inspired by wood, stone and organic materials, bringing warmth and authenticity to your space.\nQuality and Durability|Carefully selected flooring designed for long-lasting performance, resilience and lasting value.\nEasy Maintenance|Practical finishes designed to resist stains and wear, so caring for your floors is simple.", background: "#ffffff", paddingY: 56 }),
      make("service-area", { title: "Areas We Serve", body: "Oakville\nBurlington\nMississauga\nKitchener\nNiagara Falls\nSt. Catharines\nHamilton\nMilton\nGeorgetown\nEtobicoke", background: "#f5f4f0", paddingY: 48 }),
      make("quote-cta", { title: "Talk with Versatile Flooring", body: "Get expert guidance and dependable service for your next flooring project.", buttonText: "Contact Us", buttonUrl: "/contact-us" }),
    ],
    "/contact-us": [
      make("hero", { title: "How can we help?", body: "Find out how to get in touch with our friendly team. Whether you need product advice, help choosing the right floor, or support with an order, we're here for you.", background: "#ffffff", textColor: "#202723", align: "center", paddingY: 64 }),
      make("features", { title: "Contact Our Team", body: "Flooring Experts|Got questions about our products or need a hand choosing the right floor for your home or project?\nCustomer Support|Already placed an order or need help with delivery, pricing or stock? Our team is here to help.", background: "#f5f4f0", paddingY: 48 }),
      make("text", { title: "Helpful Links", body: "Delivery Information|Find out about delivery dates, tracking and what to expect on delivery day.\nPrice Match Promise|Seen the same floor for less elsewhere? Learn how we can match it.\nAdvice Hub|Explore guides and tips to compare flooring types, finishes and installations.", background: "#ffffff", paddingY: 48 }),
      make("contact-card", { title: "Contact us directly — Get in touch", body: "Let's get started — request a consultation today and take the first step toward your dream floors.\nPhone|(289) 242-0798\nEmail|sales@versatileflooring.ca\nHours|Monday–Friday: 8am–7pm; Saturday: 9am–5pm; Sunday: Closed\nShowroom & Head Office|1144 Speers Rd, Unit 2, Oakville, ON L6L 2X4, Canada", buttonText: "Request a Callback", buttonUrl: "/request-call-back", background: "#f9f2e4", paddingY: 56 }),
    ],
    "/vinyl": [
      make("hero", { title: "Luxury Vinyl Flooring", body: "Waterproof, family-friendly and beautifully realistic — discover LVT that recreates oak, stone and herringbone without the upkeep.", buttonText: "Enquire Now", buttonUrl: "/get-quote", imageUrl: "/images/floor-bg.jpg", background: "#f5f4f0", textColor: "#202723", paddingY: 56 }),
      make("comparison", { title: "Find the right luxury vinyl floor", body: "Construction|SPC rigid core and glue-down LVT options\nPerformance|Waterproof and water-resistant ranges\nInstallation|Click lock and glue-down installation systems\nStyle|Oak, stone, herringbone and realistic wood effects", background: "#ffffff", paddingY: 48 }),
      make("product-grid", { title: "Explore Luxury Vinyl Flooring", body: "Waterproof SPC|Rigid core options for busy homes\nGlue-down LVT|A seamless, low-profile finish\nClick LVT|Practical floating installation systems\nWoden|Explore Woden collections and thicknesses", background: "#f5f4f0", paddingY: 56 }),
      make("faq-accordion", { title: "Luxury Vinyl Flooring FAQs", body: "Is LVT flooring waterproof?|Our SPC click ranges are fully waterproof, making them ideal for kitchens, bathrooms and basements. Glue-down LVT is water-resistant when installed correctly.\nCan LVT be used with underfloor heating?|Most LVT floors are compatible with underfloor heating. Check the product page for the recommended maximum temperature and follow the manufacturer's installation guide.\nWhat's the difference between SPC and glue-down LVT?|SPC has a rigid stone-plastic core and clicks together. Glue-down LVT is thinner, quieter underfoot and gives a seamless, low-profile finish.", background: "#ffffff", paddingY: 48 }),
      make("quote-cta", { title: "Find your luxury vinyl floor", body: "Compare waterproof options, order samples and get advice from our flooring team.", buttonText: "Enquire Now", buttonUrl: "/get-quote" }),
    ],
    "/installation": [
      make("hero", { title: "Installation Guides", body: "Fitting guides and expert installation advice for laminate, engineered wood, vinyl and solid wood flooring from Versatile Flooring in Oakville.", buttonText: "Get Installation Advice", buttonUrl: "/get-quote", background: "#f5f4f0", paddingY: 56 }),
      make("features", { title: "Explore Installation Guides", body: "How to Lay Laminate Flooring|Tools, preparation, click-joint installation and the finishing touches for a flawless laminate floor.\nFlooring Underlay|Choose the right underlay and learn how it helps with moisture, sound and comfort.\nFitting Equipment|Spacers, tapping blocks, pull bars and other essentials that make fitting easier.\nAll Flooring Accessories|Beading, skirting, thresholds and finishing details for every floor type.", background: "#ffffff", paddingY: 56 }),
      make("quote-cta", { title: "Need a hand?", body: "Talk with our team about flooring preparation, products and professional installation.", buttonText: "Contact Our Team", buttonUrl: "/contact-us" }),
    ],
    "/request-call-back": [
      make("hero", { title: "Request A Callback From An Expert", body: "Tell us how to reach you and a flooring specialist will get back to you to discuss your project.", background: "#f5f4f0", align: "center", paddingY: 64 }),
      make("contact-card", { title: "Speak with a flooring expert", body: "First name\nLast name\nPhone number\nEmail address\nOur team can help with product advice, flooring selection, estimates and installation questions.", buttonText: "Contact Us", buttonUrl: "/contact-us", background: "#ffffff", paddingY: 48 }),
    ],
    "/trade-registration": [
      make("hero", { title: "Apply for a trade account", body: "Are you a flooring installer, builder, contractor, interior designer, architect, property manager or retailer? Apply to join the Versatile Flooring trade programme.", background: "#f5f4f0", align: "center", paddingY: 64 }),
      make("features", { title: "Who can apply?", body: "Flooring installer|Professional flooring installers\nBuilder / contractor|Builders and renovation contractors\nInterior designer|Interior design professionals\nArchitect|Architects and specifiers\nProperty manager|Property and facilities managers\nRetailer|Flooring and home improvement retailers", background: "#ffffff", paddingY: 48 }),
      make("text", { title: "Trade account application", body: "The registration form on the live page collects your first name, last name, business name, email address, phone number and trade type. Use the live registration page to submit your application.", background: "#f5f4f0", paddingY: 48 }),
      make("quote-cta", { title: "Questions about trade accounts?", body: "Contact our team and we’ll be happy to help.", buttonText: "Contact Us", buttonUrl: "/contact-us" }),
    ],
    "/trade-discounts": [
      make("hero", { title: "Trade Discounts", body: "Explore trade benefits for approved flooring professionals.", buttonText: "Apply for Trade", buttonUrl: "/trade-registration" }),
      make("benefits", { title: "Trade Benefits", body: "15% off floors for approved trade accounts\n25% off accessories after approval\nUnlimited samples" }),
      make("quote-cta", { title: "Apply for trade benefits", body: "Register your business to learn more.", buttonText: "Register Now", buttonUrl: "/trade-registration" }),
    ],
    "/sale": [
      make("hero", { title: "Flooring Sale", body: "Explore selected flooring offers and speak with our team about availability.", buttonText: "Explore Flooring", buttonUrl: "/vinyl-flooring", align: "center" }),
      make("product-grid", { title: "Explore Sale Flooring", body: "Vinyl flooring|Explore selected styles\nEngineered wood|Explore selected collections\nLaminate|Explore selected designs" }),
      make("quote-cta", { title: "Need help choosing?", body: "Our flooring experts can help compare available options.", buttonText: "Contact Us", buttonUrl: "/contact-us" }),
    ],
  };
  const blocks = pageLayouts[path] ?? [
    make("hero", { title: editablePages.find((page) => page.path === path)?.name ?? "Website Page", body: "Edit this page draft. The live page remains unchanged until a future approved publishing step.", align: "left" }),
    make("text", { title: "Page content", body: "Add the content for this page here." }),
    make("quote-cta", { title: "Contact Versatile Flooring", body: "Speak with our flooring team.", buttonText: "Contact Us", buttonUrl: "/contact-us" }),
  ];
  return blocks.map((block, index) => ({ ...block, id: `${path.replace(/[^a-z0-9]+/gi, "-")}-imported-${index + 1}` }));
}

export default function VisualBuilderPage() {
  const [blocks, setBlocks] = useState<PageBlock[]>(starterBlocks);
  const [selectedId, setSelectedId] = useState(starterBlocks[0].id);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [saved, setSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [previewOriginal, setPreviewOriginal] = useState(false);
  const [history, setHistory] = useState<PageBlock[][]>([]);
  const [redoHistory, setRedoHistory] = useState<PageBlock[][]>([]);
  const [copiedBlock, setCopiedBlock] = useState<PageBlock | null>(null);
  const [pagePath, setPagePath] = useState("/vinyl-flooring");
  const [pageName, setPageName] = useState("Vinyl Flooring Landing Page");
  const [loaded, setLoaded] = useState(false);
  const [loadedPath, setLoadedPath] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ id: string; position: "before" | "after" } | null>(null);
  const [selectedInnerId, setSelectedInnerId] = useState<string | null>(null);
  const [moveTargetContainerId, setMoveTargetContainerId] = useState("");

  useEffect(() => {
    let active = true;
    const defaultName = editablePages.find((page) => page.path === pagePath)?.name ?? "Website Page";
    setLoaded(false);
    setLoadedPath(null);
    const pageStarter = getPageStarterBlocks(pagePath);
    setBlocks(pageStarter);
    setSelectedId(pageStarter[0]?.id ?? "");
    setPageName(`${defaultName} Page`);
    function restoreDraft() {
      try {
        const raw = window.localStorage.getItem(`${STORAGE_KEY}:${pagePath}`);
        if (raw) {
          const parsed = JSON.parse(raw) as { blocks?: PageBlock[]; pageName?: string };
          if (Array.isArray(parsed.blocks)) {
            const isOldSharedStarter = parsed.blocks.length === starterBlocks.length &&
              parsed.blocks.every((block, index) =>
                block.id === starterBlocks[index].id &&
                block.title === starterBlocks[index].title &&
                block.body === starterBlocks[index].body
              );
            if (!isOldSharedStarter) {
              setBlocks(parsed.blocks);
              setSelectedId(parsed.blocks[0].id);
              setSaveMessage("Restored draft from this browser");
            } else {
              setSaveMessage("Loaded page-specific starting layout");
            }
          }
          if (parsed.pageName) setPageName(parsed.pageName);
        }
      } catch {
        // Ignore an invalid local draft and keep the starter layout.
      }
      if (active) { setLoadedPath(pagePath); setLoaded(true); }
    }
    restoreDraft();
    return () => { active = false; };
  }, [pagePath]);

  const selected = useMemo(() => blocks.find((block) => block.id === selectedId) ?? blocks[0], [blocks, selectedId]);
  const previewBlocks = useMemo(() => previewOriginal ? getPageStarterBlocks(pagePath) : blocks, [previewOriginal, pagePath, blocks]);

  useEffect(() => {
    if (!loaded || loadedPath !== pagePath) return;
    try {
      window.localStorage.setItem(`${STORAGE_KEY}:${pagePath}`, JSON.stringify({ pageName, blocks }));
    } catch {
      // The explicit server save remains available if browser storage is full or disabled.
    }
  }, [blocks, pageName, pagePath, loaded, loadedPath]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const typing = tag === "input" || tag === "textarea" || target?.isContentEditable;
      if (typing) return;
      const mod = event.ctrlKey || event.metaKey;
      if (mod && event.key.toLowerCase() === "s") {
        event.preventDefault();
        void saveDraft();
      } else if (mod && event.key.toLowerCase() === "z" && event.shiftKey) {
        event.preventDefault();
        redo();
      } else if (mod && event.key.toLowerCase() === "z") {
        event.preventDefault();
        undo();
      } else if (mod && event.key.toLowerCase() === "c") {
        event.preventDefault();
        copySelected();
      } else if (mod && event.key.toLowerCase() === "v") {
        event.preventDefault();
        pasteCopied();
      } else if ((event.key === "Delete" || event.key === "Backspace") && selected) {
        event.preventDefault();
        removeBlock(selected.id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function recordHistory() {
    setHistory((items) => [...items.slice(-49), blocks]);
    setRedoHistory([]);
  }

  function makeInnerElement(type: InnerElementType): InnerElement {
    return { id: `inner-${Date.now()}-${Math.random().toString(36).slice(2,6)}`, type, content: type === "heading" ? "New heading" : type === "text" ? "Add your text here." : type === "button" ? "Learn more" : type === "container" ? "Container" : type === "columns" ? "Two columns" : "Image", ...(type === "image" ? { imageUrl: "" } : {}), ...(type === "container" ? { children: [] } : {}), ...(type === "columns" ? { columns: [[], []] } : {}) };
  }

  function appendToTree(nodes: InnerElement[], parentId: string | null, element: InnerElement): InnerElement[] {
    if (!parentId) return [...nodes, element];
    return nodes.map(node => node.id === parentId && node.type === "container"
      ? { ...node, children: [...(node.children ?? []), element] }
      : { ...node, children: node.children ? appendToTree(node.children, parentId, element) : node.children,
          columns: node.columns ? node.columns.map(column => appendToTree(column, parentId, element)) : node.columns });
  }

  function patchTree(nodes: InnerElement[], id: string, patch: Partial<InnerElement>): InnerElement[] {
    return nodes.map(node => node.id === id ? { ...node, ...patch } : {
      ...node,
      children: node.children ? patchTree(node.children, id, patch) : node.children,
      columns: node.columns ? node.columns.map(column => patchTree(column, id, patch)) : node.columns,
    });
  }

  function removeFromTree(nodes: InnerElement[], id: string): InnerElement[] {
    return nodes.filter(node => node.id !== id).map(node => ({
      ...node,
      children: node.children ? removeFromTree(node.children, id) : node.children,
      columns: node.columns ? node.columns.map(column => removeFromTree(column, id)) : node.columns,
    }));
  }

  function insertAfterSelected(nodes: InnerElement[], selectedId: string, element: InnerElement): { nodes: InnerElement[]; inserted: boolean } {
    const directIndex = nodes.findIndex(node => node.id === selectedId);
    if (directIndex >= 0) {
      const next = [...nodes];
      next.splice(directIndex + 1, 0, element);
      return { nodes: next, inserted: true };
    }
    let inserted = false;
    const next = nodes.map(node => {
      if (inserted) return node;
      if (node.children) {
        const result = insertAfterSelected(node.children, selectedId, element);
        if (result.inserted) { inserted = true; return { ...node, children: result.nodes }; }
      }
      if (node.columns) {
        const columns = node.columns.map(column => {
          if (inserted) return column;
          const result = insertAfterSelected(column, selectedId, element);
          if (result.inserted) { inserted = true; return result.nodes; }
          return column;
        });
        if (inserted) return { ...node, columns };
      }
      return node;
    });
    return { nodes: next, inserted };
  }

  function insertIntoParent(nodes: InnerElement[], parentId: string | null, element: InnerElement, columnIndex = 0): InnerElement[] {
    if (!parentId) return [...nodes, element];
    return nodes.map(node => {
      if (node.id === parentId && node.type === "container") return { ...node, children: [...(node.children ?? []), element] };
      if (node.id === parentId && node.type === "columns") return { ...node, columns: (node.columns ?? [[], []]).map((column, index) => index === columnIndex ? [...column, element] : column) };
      return { ...node, children: node.children ? insertIntoParent(node.children, parentId, element, columnIndex) : node.children, columns: node.columns ? node.columns.map(column => insertIntoParent(column, parentId, element, columnIndex)) : node.columns };
    });
  }

  function insertInnerElement(parentId: string | null, type: InnerElementType, columnIndex = 0) {
    if (!selected) return;
    const element = makeInnerElement(type);
    recordHistory();
    setBlocks(items => items.map(block => block.id === selected.id ? { ...block, children: insertIntoParent(block.children ?? [], parentId, element, columnIndex) } : block));
    setSelectedInnerId(element.id); setSaved(false); setSaveMessage("Unsaved changes");
  }

  function addInnerElement(type: InnerElementType) {
    if (!selected) return;
    const tree = selected.children ?? [];
    const active = selectedInnerId ? findInnerElement(tree, selectedInnerId) : null;
    if (active?.type === "container") insertInnerElement(active.id, type);
    else if (active?.type === "columns") insertInnerElement(active.id, type, 0);
    else if (active && selectedInnerId) {
      const parent = findInnerParent(tree, selectedInnerId);
      insertInnerElement(parent?.parentId ?? null, type, parent?.columnIndex ?? 0);
    } else insertInnerElement(null, type);
  }

  function findInnerParent(nodes: InnerElement[], id: string, parentId: string | null = null, columnIndex = 0): { parentId: string | null; columnIndex: number } | null {
    for (const node of nodes) {
      if (node.id === id) return { parentId, columnIndex };
      const inChildren = findInnerParent(node.children ?? [], id, node.type === "container" ? node.id : parentId, columnIndex);
      if (inChildren) return inChildren;
      for (let index = 0; index < (node.columns ?? []).length; index++) {
        const inColumn = findInnerParent(node.columns![index], id, node.id, index);
        if (inColumn) return inColumn;
      }
    }
    return null;
  }

  function findInnerElement(nodes: InnerElement[], id: string): InnerElement | null {
    for (const node of nodes) {
      if (node.id === id) return node;
      const nested = findInnerElement(node.children ?? [], id);
      if (nested) return nested;
      for (const column of node.columns ?? []) {
        const found = findInnerElement(column, id);
        if (found) return found;
      }
    }
    return null;
  }

  function appendToColumn(nodes: InnerElement[], parentId: string, columnIndex: number, element: InnerElement): InnerElement[] {
    return nodes.map(node => node.id === parentId && node.type === "columns"
      ? { ...node, columns: (node.columns ?? [[], []]).map((column, index) => index === columnIndex ? [...column, element] : column) }
      : { ...node, children: node.children ? appendToColumn(node.children, parentId, columnIndex, element) : node.children,
          columns: node.columns ? node.columns.map(column => appendToColumn(column, parentId, columnIndex, element)) : node.columns });
  }

  function addInnerElementToColumn(columnIndex: number, type: InnerElementType = "text") {
    if (!selected || !selectedInnerId) return;
    const element = makeInnerElement(type);
    recordHistory();
    setBlocks(items => items.map(block => block.id === selected.id ? { ...block, children: appendToColumn(block.children ?? [], selectedInnerId, columnIndex, element) } : block));
    setSelectedInnerId(element.id); setSaved(false); setSaveMessage("Unsaved changes");
  }

  function changeInnerElement(id: string, patch: Partial<InnerElement>) {
    if (!selected) return;
    recordHistory();
    setBlocks(items => items.map(block => block.id === selected.id ? { ...block, children: patchTree(block.children ?? [], id, patch) } : block));
    setSaved(false); setSaveMessage("Unsaved changes");
  }

  function moveInnerElement(
    dragId: string,
    targetId: string,
    position: "before" | "after" | "inside" | "column-0" | "column-1" = "before",
    sourceBlockId = selected?.id,
    targetBlockId = selected?.id,
  ) {
    if (!sourceBlockId || !targetBlockId || !dragId || !targetId || dragId === targetId) return;
    const sourceBlock = blocks.find(block => block.id === sourceBlockId);
    const targetBlock = blocks.find(block => block.id === targetBlockId);
    if (!sourceBlock || !targetBlock) return;
    const sourceTree = sourceBlock.children ?? [];
    const targetTree = targetBlock.children ?? [];
    const moving = findInnerElement(sourceTree, dragId);
    const target = findInnerElement(targetTree, targetId);
    if (!moving || !target) return;

    // A container (or columns layout) cannot be dropped into itself or anything inside it.
    if (findInnerElement([...(moving.children ?? []), ...(moving.columns ?? []).flat()], targetId)) return;
    if (position === "inside" && target.type !== "container" && target.type !== "columns") return;
    if ((position === "column-0" || position === "column-1") && target.type !== "columns") return;

    const sourceAfterRemoval = removeFromTree(sourceTree, dragId);
    const destinationBase = sourceBlockId === targetBlockId ? sourceAfterRemoval : targetTree;
    const insertAtTarget = (nodes: InnerElement[]): { nodes: InnerElement[]; inserted: boolean } => {
      const targetIndex = nodes.findIndex(node => node.id === targetId);
      if (targetIndex >= 0) {
        const next = [...nodes];
        const destination = next[targetIndex];
        if (position === "inside" && destination.type === "container") {
          next[targetIndex] = { ...destination, children: [...(destination.children ?? []), moving] };
          return { nodes: next, inserted: true };
        }
        if (position === "inside" && destination.type === "columns") {
          next[targetIndex] = { ...destination, columns: (destination.columns ?? [[], []]).map((column, index) => index === 0 ? [...column, moving] : column) };
          return { nodes: next, inserted: true };
        }
        if ((position === "column-0" || position === "column-1") && destination.type === "columns") {
          const columnIndex = position === "column-1" ? 1 : 0;
          next[targetIndex] = { ...destination, columns: (destination.columns ?? [[], []]).map((column, index) => index === columnIndex ? [...column, moving] : column) };
          return { nodes: next, inserted: true };
        }
        next.splice(targetIndex + (position === "after" ? 1 : 0), 0, moving);
        return { nodes: next, inserted: true };
      }

      for (let index = 0; index < nodes.length; index++) {
        const node = nodes[index];
        if (node.children?.length) {
          const result = insertAtTarget(node.children);
          if (result.inserted) {
            const next = [...nodes];
            next[index] = { ...node, children: result.nodes };
            return { nodes: next, inserted: true };
          }
        }
        if (node.columns?.length) {
          for (let columnIndex = 0; columnIndex < node.columns.length; columnIndex++) {
            const result = insertAtTarget(node.columns[columnIndex]);
            if (result.inserted) {
              const next = [...nodes];
              next[index] = { ...node, columns: node.columns.map((column, current) => current === columnIndex ? result.nodes : column) };
              return { nodes: next, inserted: true };
            }
          }
        }
      }
      return { nodes, inserted: false };
    };

    const result = insertAtTarget(destinationBase);
    if (!result.inserted) return;
    recordHistory();
    setBlocks(items => items.map(block => {
      if (sourceBlockId === targetBlockId && block.id === sourceBlockId) return { ...block, children: result.nodes };
      if (block.id === sourceBlockId) return { ...block, children: sourceAfterRemoval };
      if (block.id === targetBlockId) return { ...block, children: result.nodes };
      return block;
    }));
    setSelectedId(targetBlockId);
    setSelectedInnerId(dragId);
    setSaved(false);
    setSaveMessage(sourceBlockId === targetBlockId ? "Element repositioned — unsaved changes" : "Element moved to another section — unsaved changes");
  }

  function moveInnerIntoContainer(dragId: string, targetId: string) {
    if (!selected || !dragId || !targetId || dragId === targetId) return;
    const tree = selected.children ?? [];
    const moving = findInnerElement(tree, dragId);
    const target = findInnerElement(tree, targetId);
    if (!moving || !target || target.type !== "container") return;
    if (findInnerElement([...(moving.children ?? []), ...(moving.columns ?? []).flat()], targetId)) return;
    recordHistory();
    const detached = removeFromTree(tree, dragId);
    const next = appendToTree(detached, targetId, moving);
    setBlocks(items => items.map(block => block.id === selected.id ? { ...block, children: next } : block));
    setSelectedInnerId(dragId);
    setMoveTargetContainerId("");
    setSaved(false);
    setSaveMessage("Element moved into container");
  }

  function removeInnerElement(id: string) {
    if (!selected) return; recordHistory();
    setBlocks(items => items.map(block => block.id === selected.id ? { ...block, children: removeFromTree(block.children ?? [], id) } : block));
    setSelectedInnerId(null); setSaved(false); setSaveMessage("Unsaved changes");
  }

  function changeBlock(id: string, patch: Partial<PageBlock>) {
    recordHistory();
    setBlocks((items) => items.map((block) => block.id === id ? { ...block, ...patch } : block));
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function addBlock(type: BlockType) {
    const block = makeBlock(type);
    recordHistory();
    setBlocks((items) => [...items, block]);
    setSelectedId(block.id);
    setShowAdd(false);
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function moveBlockTo(dragId: string, targetId: string, position: "before" | "after" = "before") {
    if (dragId === targetId) return;
    const from = blocks.findIndex((item) => item.id === dragId);
    const to = blocks.findIndex((item) => item.id === targetId);
    if (from < 0 || to < 0) return;
    const next = [...blocks];
    const [moving] = next.splice(from, 1);
    const targetIndex = next.findIndex((item) => item.id === targetId);
    if (targetIndex < 0) return;
    next.splice(targetIndex + (position === "after" ? 1 : 0), 0, moving);
    if (next.every((item, index) => item.id === blocks[index]?.id)) return;
    recordHistory();
    setBlocks(next);
    setSelectedId(dragId);
    setSaved(false);
    setSaveMessage("Section moved — unsaved changes");
  }

  function moveBlock(id: string, direction: -1 | 1) {
    const index = blocks.findIndex((block) => block.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= blocks.length) return;
    recordHistory();
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    setBlocks(next);
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function removeBlock(id: string) {
    if (!blocks.some((block) => block.id === id)) return;
    recordHistory();
    const next = blocks.filter((block) => block.id !== id);
    setBlocks(next);
    if (selectedId === id) setSelectedId(next[0]?.id ?? "");
    setSelectedInnerId(null);
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function duplicateBlock(block: PageBlock) {
    const copy = { ...block, id: `${block.type}-${Date.now()}` };
    recordHistory();
    const index = blocks.findIndex((item) => item.id === block.id);
    const next = [...blocks];
    next.splice(index + 1, 0, copy);
    setBlocks(next);
    setSelectedId(copy.id);
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function undo() {
    const previous = history[history.length - 1];
    if (!previous) return;
    setRedoHistory((items) => [...items, blocks]);
    setBlocks(previous);
    setHistory((items) => items.slice(0, -1));
    setSelectedId(previous[0]?.id ?? "");
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function redo() {
    const next = redoHistory[redoHistory.length - 1];
    if (!next) return;
    setHistory((items) => [...items, blocks]);
    setBlocks(next);
    setRedoHistory((items) => items.slice(0, -1));
    setSelectedId(next[0]?.id ?? "");
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function copySelected() {
    if (!selected) return;
    setCopiedBlock({ ...selected });
    setSaveMessage("Section copied — paste it anywhere in this page");
  }

  function pasteCopied() {
    if (!copiedBlock) return;
    const pasted = { ...copiedBlock, id: `${copiedBlock.type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };
    recordHistory();
    const selectedIndex = blocks.findIndex((block) => block.id === selectedId);
    const next = [...blocks];
    next.splice(selectedIndex >= 0 ? selectedIndex + 1 : next.length, 0, pasted);
    setBlocks(next);
    setSelectedId(pasted.id);
    setSaved(false);
    setSaveMessage("Unsaved changes");
  }

  function startBlankPage() {
    if (blocks.length && !window.confirm("Start with a blank canvas? This replaces the current page draft in this browser. Save a copy first if you want to keep it.")) return;
    recordHistory();
    setBlocks([]);
    setSelectedId("");
    setSelectedInnerId(null);
    setShowAdd(false);
    setSaved(false);
    setSaveMessage("Blank canvas — add your first section");
  }

  function restoreOriginalPage() {
    const originalBlocks = getPageStarterBlocks(pagePath);
    setBlocks(originalBlocks);
    setSelectedId(originalBlocks[0]?.id ?? "");
    setSelectedInnerId(null);
    setHistory([]);
    setRedoHistory([]);
    setSaved(false);
    setSaveMessage("Original page content restored — save draft to keep it");
  }

  function saveDraft() {
    setSaved(false);
    setSaveMessage("Saving draft…");
    try {
      window.localStorage.setItem(`${STORAGE_KEY}:${pagePath}`, JSON.stringify({ pageName, blocks }));
      setSaved(true);
      setSaveMessage("Draft saved in this browser");
    } catch {
      setSaveMessage("Could not save this draft in browser storage");
    }
  }

  if (!loaded) return <div className="min-h-screen bg-[#f4f5f6] p-8 text-sm text-gray-500">Loading visual editor…</div>;

  return (
    <div className="flex h-screen min-h-[680px] flex-col overflow-hidden bg-[#f4f5f6] text-[#202723]">
      <header className="z-20 flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/admin" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Back to admin"><ArrowLeft size={18} /></Link>
          <div className="hidden h-7 w-px bg-gray-200 sm:block" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold"><LayoutTemplate size={16} /> Visual Page Builder</div>
            <div className="truncate text-[11px] text-gray-400">Draft for {pagePath} · {pageName}</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={undo} disabled={!history.length} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-30" title="Undo (Ctrl+Z)"><Undo2 size={17} /></button>
          <button onClick={redo} disabled={!redoHistory.length} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-30" title="Redo (Ctrl+Shift+Z)"><Redo2 size={17} /></button>
          <button onClick={copySelected} disabled={!selected} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-30" title="Copy section (Ctrl+C)"><Copy size={16} /></button>
          <button onClick={pasteCopied} disabled={!copiedBlock} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-30" title="Paste section (Ctrl+V)"><Plus size={16} /></button>
          <div className="mx-2 hidden h-6 w-px bg-gray-200 sm:block" />
          <div className="hidden items-center rounded-lg bg-gray-100 p-1 md:flex">
            <button onClick={() => setDevice("desktop")} className={`rounded-md p-1.5 ${device === "desktop" ? "bg-white shadow-sm" : "text-gray-500"}`} title="Desktop"><Monitor size={16} /></button>
            <button onClick={() => setDevice("tablet")} className={`rounded-md p-1.5 ${device === "tablet" ? "bg-white shadow-sm" : "text-gray-500"}`} title="Tablet"><Tablet size={16} /></button>
            <button onClick={() => setDevice("mobile")} className={`rounded-md p-1.5 ${device === "mobile" ? "bg-white shadow-sm" : "text-gray-500"}`} title="Mobile"><Smartphone size={16} /></button>
          </div>
          <a href={pagePath} target="_blank" rel="noreferrer" className="ml-2 hidden items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium hover:bg-gray-50 sm:flex"><Eye size={14} /> Live page</a>
          <button onClick={() => setPreviewOriginal((value) => !value)} className={`ml-2 hidden items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50 md:flex ${previewOriginal ? "border-[#78917f] bg-[#edf3ee] text-[#263b32]" : "border-gray-200"}`} title="Preview the original page without changing your draft"><Eye size={14} /> {previewOriginal ? "Back to draft" : "Preview original"}</button><button onClick={restoreOriginalPage} className="ml-2 hidden items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium hover:bg-gray-50 md:flex" title="Replace the current draft with the imported original page sections">Restore original</button>
          <button onClick={saveDraft} className="ml-2 flex items-center gap-1.5 rounded-lg bg-[#263b32] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1d3028]"><Save size={14} /> Save draft</button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col xl:flex-row">
        <aside className="z-10 flex w-full max-h-[34vh] shrink-0 flex-col border-b border-gray-200 bg-white xl:w-[250px] xl:max-h-none xl:border-b-0 xl:border-r">
          <div className="border-b border-gray-100 p-4">
            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[.14em] text-gray-400">Draft target page</label>
            <select value={pagePath} onChange={(e) => setPagePath(e.target.value)} className="mb-3 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#617c6c]">
              {editablePages.map((page) => <option key={page.path} value={page.path}>{page.name} ({page.path})</option>)}
            </select>
            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[.14em] text-gray-400">Page name</label>
            <input value={pageName} onChange={(e) => { setPageName(e.target.value); setSaved(false);
    setSaveMessage("Unsaved changes"); }} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#617c6c]" />
            <button onClick={startBlankPage} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#8da494] px-3 py-2 text-xs font-semibold text-[#263b32] hover:bg-[#f0f5f1]"><Plus size={14} /> Start with a blank page</button>
          </div>
          <div className="flex items-center justify-between px-4 pb-2 pt-4">
            <span className="text-[10px] font-bold uppercase tracking-[.14em] text-gray-400">Page structure</span>
            <button onClick={() => setShowAdd((value) => !value)} className="rounded-md p-1 text-gray-500 hover:bg-gray-100" title="Add section"><Plus size={17} /></button>
          </div>
          {showAdd && <div className="mx-3 mb-2 max-h-[24vh] overflow-y-auto overscroll-contain rounded-xl border border-gray-200 bg-gray-50 p-2 xl:max-h-[45vh]">
            <div className="mb-1 px-2 text-[10px] font-bold uppercase text-gray-400">Add a section</div>
            {(Object.keys(blockNames) as BlockType[]).map((type) => <button key={type} onClick={() => addBlock(type)} className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-xs hover:bg-white"><span>{blockNames[type]}</span><Plus size={13} className="text-gray-400" /></button>)}
          </div>}
          <div className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
            {blocks.map((block, index) => <div key={block.id} draggable onDragStart={(event) => { event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/page-block", block.id); setDraggedId(block.id); }} onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "move"; const rect = event.currentTarget.getBoundingClientRect(); setDropTarget({ id: block.id, position: event.clientY > rect.top + rect.height / 2 ? "after" : "before" }); }} onDrop={(event) => { event.preventDefault(); const id = event.dataTransfer.getData("text/page-block") || draggedId; if (id) moveBlockTo(id, block.id, dropTarget?.id === block.id ? dropTarget.position : "before"); setDraggedId(null); setDropTarget(null); }} onDragEnd={() => { setDraggedId(null); setDropTarget(null); }} className={`group relative flex cursor-grab items-center gap-1 rounded-xl border p-1.5 active:cursor-grabbing ${selectedId === block.id ? "border-[#8da494] bg-[#f0f5f1]" : "border-transparent hover:bg-gray-50"} ${draggedId === block.id ? "opacity-40" : ""} ${dropTarget?.id === block.id && dropTarget.position === "before" ? "border-t-2 border-t-[#263b32]" : ""} ${dropTarget?.id === block.id && dropTarget.position === "after" ? "border-b-2 border-b-[#263b32]" : ""}`}>
              <button onClick={() => setSelectedId(block.id)} className="flex min-w-0 flex-1 items-center gap-2 px-2 py-2 text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm">{block.type === "image" ? <ImageIcon size={14} /> : block.type === "text" ? <Type size={14} /> : <LayoutTemplate size={14} />}</span>
                <span className="min-w-0"><span className="block text-[11px] font-semibold">{blockNames[block.type]}</span><span className="block truncate text-[10px] text-gray-400">{block.title}</span></span>
              </button>
              <div className="flex items-center gap-1">
                <button onClick={(event) => { event.stopPropagation(); removeBlock(block.id); }} className="rounded p-1 text-red-500 hover:bg-red-50 hover:text-red-700" title="Delete section" aria-label={`Delete ${blockNames[block.type]} section`}><Trash2 size={13} /></button>
                <div className="flex flex-col opacity-70 transition group-hover:opacity-100">
                <button onClick={() => moveBlock(block.id, -1)} disabled={index === 0} className="p-0.5 text-gray-400 hover:text-gray-800 disabled:opacity-20"><ArrowUp size={12} /></button>
                <button onClick={() => moveBlock(block.id, 1)} disabled={index === blocks.length - 1} className="p-0.5 text-gray-400 hover:text-gray-800 disabled:opacity-20"><ArrowDown size={12} /></button>
                </div>
              </div>
            </div>)}
            <button onClick={() => setShowAdd(true)} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-xs font-medium text-gray-500 hover:border-gray-500 hover:text-gray-800"><Plus size={14} /> Add section</button>
          </div>
          <div className="border-t border-gray-100 p-3 text-[10px] leading-relaxed text-gray-400">Private draft for {pagePath}. Changes auto-save in this browser; Save draft stores a local copy. Shortcuts: Ctrl/Cmd+Z undo, Shift+Z redo, C copy, V paste, Delete remove, S save.</div>
        </aside>

        <main className="min-w-0 flex-1 overflow-auto px-4 py-6 sm:px-8">
          {blocks.length === 0 && !previewOriginal && <div className="mx-auto flex min-h-[65vh] max-w-[900px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white px-8 py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3ee] text-[#263b32]"><LayoutTemplate size={27} /></div>
            <h2 className="text-xl font-semibold text-[#202723]">Your page starts here</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">This is a completely blank canvas. Add a section from the left panel, then build it with widgets and containers.</p>
            <button onClick={() => setShowAdd(true)} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#263b32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d3028]"><Plus size={16} /> Add your first section</button>
          </div>}
          <div className="mx-auto flex max-w-[1180px] items-center justify-between pb-4">
            <div><div className="text-xs font-semibold text-gray-600">{previewOriginal ? "Original page preview" : "Draft preview"}</div><div className="text-[10px] text-gray-400">{previewOriginal ? "Read-only view of the original page layout — your draft is unchanged" : "Select a section to edit its content and style"}</div></div>
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1 md:hidden">
              <button onClick={() => setDevice("desktop")} className={`rounded p-1.5 ${device === "desktop" ? "bg-gray-100" : "text-gray-400"}`}><Monitor size={15}/></button>
              <button onClick={() => setDevice("tablet")} className={`rounded p-1.5 ${device === "tablet" ? "bg-gray-100" : "text-gray-400"}`}><Tablet size={15}/></button>
              <button onClick={() => setDevice("mobile")} className={`rounded p-1.5 ${device === "mobile" ? "bg-gray-100" : "text-gray-400"}`}><Smartphone size={15}/></button>
            </div>
          </div>
          <div className="mx-auto rounded-xl border border-gray-200 bg-white p-2 shadow-sm transition-all" style={{ width: device === "desktop" ? "100%" : device === "tablet" ? "min(100%, 768px)" : "min(100%, 390px)" }}>
            <div className="overflow-hidden rounded-lg bg-white">
              <div className="flex h-9 items-center gap-1.5 border-b border-gray-100 bg-gray-50 px-3"><span className="h-2 w-2 rounded-full bg-[#e7a39a]"/><span className="h-2 w-2 rounded-full bg-[#e7c98a]"/><span className="h-2 w-2 rounded-full bg-[#a9c7ac]"/><span className="ml-3 rounded bg-white px-3 py-1 text-[9px] text-gray-400">versatileflooring.ca / preview</span></div>
              <div className="min-h-[620px]">
                {previewBlocks.map((block) => <div key={block.id} draggable={!previewOriginal} onDragStart={(event) => { if (previewOriginal) return; event.stopPropagation(); event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/page-block", block.id); setDraggedId(block.id); }} onDragOver={(event) => { if (!previewOriginal && event.dataTransfer.types.includes("text/page-block")) { event.preventDefault(); const rect = event.currentTarget.getBoundingClientRect(); setDropTarget({ id: block.id, position: event.clientY > rect.top + rect.height / 2 ? "after" : "before" }); } }} onDrop={(event) => { if (previewOriginal) return; const id = event.dataTransfer.getData("text/page-block"); if (!id) return; event.preventDefault(); moveBlockTo(id, block.id, dropTarget?.id === block.id ? dropTarget.position : "before"); setDraggedId(null); setDropTarget(null); }} onDragEnd={() => { setDraggedId(null); setDropTarget(null); }} className={`relative ${previewOriginal ? "" : "cursor-grab active:cursor-grabbing"} ${!previewOriginal && dropTarget?.id === block.id ? (dropTarget.position === "before" ? "border-t-4 border-[#78917f]" : "border-b-4 border-[#78917f]") : ""}`}><PreviewBlock block={block} selected={!previewOriginal && selectedId === block.id} onSelect={() => { if (!previewOriginal) { setSelectedId(block.id); setSelectedInnerId(null); } }} selectedInnerId={previewOriginal ? null : selectedInnerId} onInnerSelect={previewOriginal ? () => {} : setSelectedInnerId} onInnerMove={previewOriginal ? () => {} : moveInnerElement} onInnerInsert={previewOriginal ? () => {} : insertInnerElement} /></div>)}
              </div>
            </div>
          </div>
        </main>

        <aside className="flex w-full max-h-[40vh] shrink-0 flex-col border-t border-gray-200 bg-white xl:w-[290px] xl:max-h-none xl:border-l xl:border-t-0">
          <div className="border-b border-gray-100 px-4 py-4"><div className="text-xs font-bold">Edit section</div><div className="mt-1 text-[10px] text-gray-400">{selected ? blockNames[selected.type] : "Choose a section"}</div></div>
          {selected ? <div className="flex-1 space-y-5 overflow-y-auto p-4">
            <div className="rounded-xl border border-[#dce6df] bg-[#f6f9f6] p-3"><div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">{(() => { const active = selectedInnerId ? findInnerElement(selected.children ?? [], selectedInnerId) : null; return active?.type === "container" ? "Add directly inside selected container" : active?.type === "columns" ? "Add to selected layout" : active ? "Add beside selected element" : "Add to this page section"; })()}</div><div className="grid grid-cols-2 gap-2">{(["heading","text","image","button","container","columns"] as InnerElementType[]).map(type => <button key={type} draggable onDragStart={event => { event.dataTransfer.effectAllowed = "copy"; event.dataTransfer.setData("text/inner-type", type); }} onClick={() => addInnerElement(type)} className="rounded-lg border border-[#dce6df] bg-white px-2 py-2 text-[11px] font-medium capitalize hover:bg-[#edf4ef] cursor-grab">⠿ {type === "container" ? "Container" : type === "columns" ? "2-column layout" : type}</button>)}</div><p className="mt-2 text-[10px] text-gray-500">Select a container first, then add a nested container, heading, text, image or button directly inside it. Select a child to add another element beside it.</p></div>{(() => { const active = selectedInnerId ? findInnerElement(selected.children ?? [], selectedInnerId) : null; return active?.type === "columns" ? <div className="space-y-2 rounded-lg border border-[#dce6df] p-2"><div className="text-[10px] font-semibold text-gray-500">Add to selected columns</div>{[0,1].map(columnIndex => <div key={columnIndex}><div className="mb-1 text-[10px] font-bold">Column {columnIndex+1}</div><div className="flex flex-wrap gap-1">{(["heading","text","image","button","container"] as InnerElementType[]).map(type => <button key={type} draggable onDragStart={event => { event.dataTransfer.effectAllowed = "copy"; event.dataTransfer.setData("text/inner-type", type); }} onClick={() => insertInnerElement(selectedInnerId,type,columnIndex)} className="rounded border border-[#dce6df] bg-white px-2 py-1 text-[9px] capitalize cursor-grab">+ {type}</button>)}</div></div>)}</div> : null; })()}{(() => { const active = selectedInnerId ? findInnerElement(selected.children ?? [], selectedInnerId) : null; if (!active) return null; return <div className="space-y-3 rounded-xl border border-[#dce6df] bg-white p-3"><div className="flex items-center justify-between gap-2"><div className="text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">Element styling</div><button type="button" onClick={() => removeInnerElement(active.id)} className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2 py-1.5 text-[10px] font-semibold text-red-600 hover:bg-red-50"><Trash2 size={12}/>{active.type === "container" ? "Delete container" : active.type === "columns" ? "Delete layout" : "Delete element"}</button></div><div className="grid grid-cols-2 gap-3"><Field label="Background colour"><input type="color" value={active.backgroundColor ?? "#ffffff"} onChange={e => changeInnerElement(active.id,{backgroundColor:e.target.value})} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1"/></Field><Field label="Text colour"><input type="color" value={active.textColor ?? "#202723"} onChange={e => changeInnerElement(active.id,{textColor:e.target.value})} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1"/></Field><Field label="Border colour"><input type="color" value={active.borderColor ?? "#d1d5db"} onChange={e => changeInnerElement(active.id,{borderColor:e.target.value})} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1"/></Field><Field label="Text alignment"><select value={active.textAlign ?? "left"} onChange={e => changeInnerElement(active.id,{textAlign:e.target.value as InnerElement["textAlign"]})} className="editor-input"><option value="left">Left</option><option value="center">Centre</option><option value="right">Right</option></select></Field><Field label="Font size (px)"><input type="number" min="10" max="72" value={active.fontSize ?? (active.type === "heading" ? 24 : 14)} onChange={e => changeInnerElement(active.id,{fontSize:Math.max(10,Math.min(72,Number(e.target.value)||14))})} className="editor-input"/></Field><Field label="Font weight"><select value={active.fontWeight ?? "normal"} onChange={e => changeInnerElement(active.id,{fontWeight:e.target.value as InnerElement["fontWeight"]})} className="editor-input"><option value="normal">Regular</option><option value="medium">Medium</option><option value="semibold">Semi-bold</option><option value="bold">Bold</option></select></Field><Field label="Corner radius (px)"><input type="number" min="0" max="40" value={active.borderRadius ?? 8} onChange={e => changeInnerElement(active.id,{borderRadius:Math.max(0,Math.min(40,Number(e.target.value)||0))})} className="editor-input"/></Field></div><div className="border-t border-gray-100 pt-3 text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">Element positioning</div><div className="rounded-lg border border-[#dce6df] bg-[#f6f9f6] p-2"><div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">Move into a container</div><select value={moveTargetContainerId} onChange={e => setMoveTargetContainerId(e.target.value)} className="editor-input"><option value="">Choose destination container</option>{flattenInnerElements(selected.children ?? []).filter(({child}) => child.type === "container" && child.id !== active.id).map(({child,depth}) => <option key={child.id} value={child.id}>{Array(Math.min(depth,4)).fill("—").join("") + " " + (child.content || "Container")}</option>)}</select><button type="button" disabled={!moveTargetContainerId || active.type === "container"} onClick={() => moveInnerIntoContainer(active.id,moveTargetContainerId)} className="mt-2 w-full rounded-lg bg-[#263b32] px-3 py-2 text-[11px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Move selected element inside</button><p className="mt-1 text-[9px] text-gray-500">This places the selected element inside the chosen container without dragging.</p></div><Field label="Horizontal alignment"><select value={active.alignSelf ?? "auto"} onChange={e => changeInnerElement(active.id,{alignSelf:e.target.value as InnerElement["alignSelf"]})} className="editor-input"><option value="auto">Follow container</option><option value="start">Left</option><option value="center">Center</option><option value="end">Right</option><option value="stretch">Stretch</option></select></Field><Field label="Element width"><select value={active.width ?? "auto"} onChange={e => changeInnerElement(active.id,{width:e.target.value as InnerElement["width"]})} className="editor-input"><option value="auto">Fit content</option><option value="full">Full width</option><option value="half">Half width</option><option value="third">One third</option></select></Field><div className="border-t border-gray-100 pt-3 text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">Margin (px)</div><div className="grid grid-cols-2 gap-2">{(["marginTop","marginRight","marginBottom","marginLeft"] as const).map((key,index) => <Field key={key} label={["Top","Right","Bottom","Left"][index]}><input type="number" min="0" max="200" value={active[key] ?? 0} onChange={e => changeInnerElement(active.id,{[key]:Math.max(0,Math.min(200,Number(e.target.value)||0))})} className="editor-input"/></Field>)}</div><div className="border-t border-gray-100 pt-3 text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">Padding (px)</div><div className="grid grid-cols-2 gap-2">{(["paddingTop","paddingRight","paddingBottom","paddingLeft"] as const).map((key,index) => <Field key={key} label={["Top","Right","Bottom","Left"][index]}><input type="number" min="0" max="200" value={active[key] ?? (active.type === "container" ? active.padding ?? 12 : 0)} onChange={e => changeInnerElement(active.id,{[key]:Math.max(0,Math.min(200,Number(e.target.value)||0))})} className="editor-input"/></Field>)}</div>{active.type === "container" && <><div className="border-t border-gray-100 pt-3 text-[10px] font-bold uppercase tracking-wider text-[#526b5a]">Container layout</div><Field label="Element arrangement"><select value={active.direction ?? "column"} onChange={e => changeInnerElement(active.id,{direction:e.target.value as InnerElement["direction"]})} className="editor-input"><option value="column">Vertical (stack)</option><option value="row">Horizontal (side by side)</option></select></Field><div className="grid grid-cols-2 gap-2"><Field label="Horizontal distribution"><select value={active.justify ?? "start"} onChange={e => changeInnerElement(active.id,{justify:e.target.value as InnerElement["justify"]})} className="editor-input"><option value="start">Start</option><option value="center">Center</option><option value="end">End</option><option value="between">Space between</option></select></Field><Field label="Vertical alignment"><select value={active.alignItems ?? "stretch"} onChange={e => changeInnerElement(active.id,{alignItems:e.target.value as InnerElement["alignItems"]})} className="editor-input"><option value="stretch">Stretch</option><option value="start">Top</option><option value="center">Middle</option><option value="end">Bottom</option></select></Field></div><div className="grid grid-cols-2 gap-2"><Field label="Gap (px)"><input type="number" min="0" max="100" value={active.gap ?? 12} onChange={e => changeInnerElement(active.id,{gap:Math.max(0,Math.min(100,Number(e.target.value)||0))})} className="editor-input"/></Field><Field label="Inner padding (px)"><input type="number" min="0" max="120" value={active.padding ?? 12} onChange={e => changeInnerElement(active.id,{padding:Math.max(0,Math.min(120,Number(e.target.value)||0))})} className="editor-input"/></Field></div></>}</div>; })()}
            {flattenInnerElements(selected.children ?? []).map(({ child, depth }) => <div key={child.id} style={{ marginLeft: Math.min(depth * 10, 30) }} className={`rounded-xl border p-3 ${selectedInnerId === child.id ? "border-[#78917f] bg-[#f6f9f6]" : "border-gray-200"}`}><button onClick={() => setSelectedInnerId(child.id)} className="mb-2 flex w-full items-center justify-between text-left text-xs font-semibold capitalize">{child.type}<span className="text-[10px] text-gray-400">Select element</span></button><Field label="Content"><textarea rows={2} value={child.content} onChange={e => changeInnerElement(child.id,{content:e.target.value})} className="editor-input" /></Field>{child.type === "image" && <Field label="Image URL"><input value={child.imageUrl ?? ""} onChange={e => changeInnerElement(child.id,{imageUrl:e.target.value})} className="editor-input" placeholder="https://..." /></Field>}{child.type === "button" && <Field label="Button link"><input value={child.link ?? ""} onChange={e => changeInnerElement(child.id,{link:e.target.value})} className="editor-input" placeholder="/get-quote" /></Field>}<button onClick={() => removeInnerElement(child.id)} className="mt-2 text-[10px] font-semibold text-red-600">Remove element</button></div>)}
            <Field label="Heading"><input value={selected.title} onChange={(e) => changeBlock(selected.id, { title: e.target.value })} className="editor-input" /></Field>
            <Field label="Text"><textarea rows={5} value={selected.body} onChange={(e) => changeBlock(selected.id, { body: e.target.value })} className="editor-input resize-y" /></Field>
            {(selected.type === "image" || selected.type === "product-card" || selected.type === "split") && <Field label="Image URL"><input value={selected.imageUrl ?? ""} onChange={(e) => changeBlock(selected.id, { imageUrl: e.target.value })} className="editor-input" placeholder="https://…" /></Field>}
            {(selected.type === "gallery" || selected.type === "before-after" || selected.type === "caption-gallery") && <Field label="Image URLs (one per line)"><textarea rows={5} value={selected.imageUrls ?? ""} onChange={(e) => changeBlock(selected.id, { imageUrls: e.target.value })} className="editor-input resize-y" placeholder="https://image-one.jpg\\nhttps://image-two.jpg" /></Field>}
            {(selected.type === "hero" || selected.type === "cta" || selected.type === "button" || selected.type === "product-card" || selected.type === "split" || selected.type === "quote-cta" || selected.type === "sample-cta") && <>
              <Field label="Button label"><input value={selected.buttonText ?? ""} onChange={(e) => changeBlock(selected.id, { buttonText: e.target.value })} className="editor-input" /></Field>
              <Field label="Button link"><input value={selected.buttonUrl ?? ""} onChange={(e) => changeBlock(selected.id, { buttonUrl: e.target.value })} className="editor-input" /></Field>
            </>}
            <Field label="Text alignment"><div className="grid grid-cols-2 gap-2"><button onClick={() => changeBlock(selected.id, { align: "left" })} className={`rounded-lg border py-2 text-xs ${selected.align === "left" ? "border-[#617c6c] bg-[#f0f5f1]" : "border-gray-200"}`}>Left</button><button onClick={() => changeBlock(selected.id, { align: "center" })} className={`rounded-lg border py-2 text-xs ${selected.align === "center" ? "border-[#617c6c] bg-[#f0f5f1]" : "border-gray-200"}`}>Center</button></div></Field>
            <Field label="Section spacing"><input type="range" min="32" max="144" step="8" value={selected.paddingY ?? 64} onChange={(e) => changeBlock(selected.id, { paddingY: Number(e.target.value) })} className="w-full accent-[#617c6c]" /><div className="mt-1 text-[10px] text-gray-400">{selected.paddingY ?? 64}px vertical padding</div></Field>
            <Field label="Content width"><select value={selected.contentWidth ?? "normal"} onChange={(e) => changeBlock(selected.id, { contentWidth: e.target.value as PageBlock["contentWidth"] })} className="editor-input"><option value="narrow">Narrow — reading focused</option><option value="normal">Standard</option><option value="wide">Wide — full sections</option></select></Field>
            <Field label="Heading size"><input type="range" min="20" max="64" step="2" value={selected.headingSize ?? (selected.type === "hero" ? 48 : 32)} onChange={(e) => changeBlock(selected.id, { headingSize: Number(e.target.value) })} className="w-full accent-[#617c6c]" /><div className="text-[10px] text-gray-400">{selected.headingSize ?? (selected.type === "hero" ? 48 : 32)}px</div></Field>
            <Field label="Body text size"><input type="range" min="12" max="24" step="1" value={selected.bodySize ?? 14} onChange={(e) => changeBlock(selected.id, { bodySize: Number(e.target.value) })} className="w-full accent-[#617c6c]" /><div className="text-[10px] text-gray-400">{selected.bodySize ?? 14}px</div></Field>
            <Field label="Corner rounding"><input type="range" min="0" max="32" step="2" value={selected.radius ?? 12} onChange={(e) => changeBlock(selected.id, { radius: Number(e.target.value) })} className="w-full accent-[#617c6c]" /><div className="text-[10px] text-gray-400">{selected.radius ?? 12}px</div></Field>
            {(selected.type === "hero" || selected.type === "cta" || selected.type === "button" || selected.type === "product-card" || selected.type === "split" || selected.type === "quote-cta" || selected.type === "sample-cta" || selected.type === "appointment-cta") && <div className="grid grid-cols-2 gap-3"><Field label="Button background"><input type="color" value={selected.buttonBackground ?? "#ffffff"} onChange={(e) => changeBlock(selected.id, { buttonBackground: e.target.value })} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1" /></Field><Field label="Button text"><input type="color" value={selected.buttonColor ?? "#263b32"} onChange={(e) => changeBlock(selected.id, { buttonColor: e.target.value })} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1" /></Field></div>}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Background"><input type="color" value={selected.background} onChange={(e) => changeBlock(selected.id, { background: e.target.value })} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1" /></Field>
              <Field label="Text colour"><input type="color" value={selected.textColor} onChange={(e) => changeBlock(selected.id, { textColor: e.target.value })} className="h-10 w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-1" /></Field>
            </div>
            <div className="border-t border-gray-100 pt-4"><div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">Section actions</div><div className="grid grid-cols-2 gap-2"><button onClick={() => duplicateBlock(selected)} className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 py-2 text-xs hover:bg-gray-50"><Copy size={13}/> Duplicate</button><button onClick={() => removeBlock(selected.id)} className="flex items-center justify-center gap-1.5 rounded-lg border border-red-100 py-2 text-xs text-red-600 hover:bg-red-50"><Trash2 size={13}/> Delete</button></div></div>
          </div> : <div className="p-4 text-xs text-gray-400">Select a section in the preview.</div>}
          <div className="border-t border-gray-100 p-4">{saved ? <div className="flex items-center gap-2 text-xs font-medium text-green-700"><Check size={15}/> {saveMessage}</div> : <div className="text-[10px] text-gray-400">{saveMessage || "Unsaved changes"}</div>}<button onClick={saveDraft} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#263b32] py-2.5 text-xs font-semibold text-white hover:bg-[#1d3028]"><Save size={14}/> Save draft</button></div>
        </aside>
      </div>
      <style jsx global>{`
        .editor-input { width:100%; border:1px solid #e5e7eb; border-radius:8px; padding:9px 10px; font-size:12px; outline:none; color:#202723; background:#fff; }
        .editor-input:focus { border-color:#78917f; box-shadow:0 0 0 2px rgba(120,145,127,.12); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[.1em] text-gray-400">{label}</span>{children}</label>;
}



function flattenInnerElements(nodes: InnerElement[], depth = 0): { child: InnerElement; depth: number }[] {
  return nodes.flatMap(child => [{ child, depth }, ...flattenInnerElements(child.children ?? [], depth + 1), ...(child.columns ?? []).flatMap(column => flattenInnerElements(column, depth + 1))]);
}
function InnerElementPreview({ element, selectedId, onSelect, onMove, onInsert, sectionId, parentId = null, parentColumnIndex = 0 }: { element: InnerElement; selectedId: string | null; onSelect: (id: string) => void; onMove: (dragId: string, targetId: string, position?: "before" | "after" | "inside" | "column-0" | "column-1", sourceBlockId?: string, targetBlockId?: string) => void; onInsert: (parentId: string | null, type: InnerElementType, columnIndex?: number) => void; sectionId: string; parentId?: string | null; parentColumnIndex?: number }) {
  const active = selectedId === element.id;
  const [dropPosition, setDropPosition] = useState<"before" | "after" | "inside" | null>(null);
  const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
    event.stopPropagation();
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/inner-element", element.id);
    event.dataTransfer.setData("text/inner-source-section", sectionId);
    event.dataTransfer.setData("text/plain", element.id);
  };
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (!event.dataTransfer.types.includes("text/inner-element") && !event.dataTransfer.types.includes("text/inner-type")) return;
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = "move";
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientY - rect.top) / Math.max(rect.height, 1);
    setDropPosition((element.type === "container" || element.type === "columns") && ratio > 0.25 && ratio < 0.75 ? "inside" : ratio < 0.5 ? "before" : "after");
  };
  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const widgetType = event.dataTransfer.getData("text/inner-type") as InnerElementType;
    if (["heading","text","image","button","container","columns"].includes(widgetType)) {
      if (element.type === "container") onInsert(element.id, widgetType);
      else if (element.type === "columns") onInsert(element.id, widgetType, 0);
      else onInsert(parentId, widgetType, parentColumnIndex);
    } else {
      const dragId = event.dataTransfer.getData("text/inner-element") || event.dataTransfer.getData("text/plain");
      if (dragId && dragId !== element.id) {
        const rect = event.currentTarget.getBoundingClientRect();
        const ratio = (event.clientY - rect.top) / Math.max(rect.height, 1);
        const position = (element.type === "container" || element.type === "columns") && ratio > 0.25 && ratio < 0.75 ? "inside" : ratio < 0.5 ? "before" : "after";
        const sourceSectionId = event.dataTransfer.getData("text/inner-source-section") || sectionId;
        onMove(dragId, element.id, position, sourceSectionId, sectionId);
      }
    }
    setDropPosition(null);
  };
  const handleColumnDrop = (event: DragEvent<HTMLDivElement>, index: number) => {
    event.preventDefault();
    event.stopPropagation();
    const widgetType = event.dataTransfer.getData("text/inner-type") as InnerElementType;
    if (["heading","text","image","button","container","columns"].includes(widgetType)) onInsert(element.id, widgetType, index);
    else {
      const dragId = event.dataTransfer.getData("text/inner-element") || event.dataTransfer.getData("text/plain");
      if (dragId && dragId !== element.id) {
        const sourceSectionId = event.dataTransfer.getData("text/inner-source-section") || sectionId;
        onMove(dragId, element.id, index === 0 ? "column-0" : "column-1", sourceSectionId, sectionId);
      }
    }
    setDropPosition(null);
  };
  const cardClass = "relative rounded-lg border p-3 text-[#202723] transition cursor-grab active:cursor-grabbing " + (active ? "border-[#78917f] ring-2 ring-[#78917f]/30 " : "border-current/15 ") + (dropPosition === "before" ? "border-t-4 border-t-[#78917f] " : "") + (dropPosition === "after" ? "border-b-4 border-b-[#78917f] " : "") + (dropPosition === "inside" ? "bg-[#edf5ef] ring-2 ring-inset ring-[#78917f]" : "");
  return <div
    draggable
    onDragStart={handleDragStart}
    onDragOver={handleDragOver}
    onDrop={handleDrop}
    onDragEnd={() => setDropPosition(null)}
    onClick={event => { event.stopPropagation(); onSelect(element.id); }}
    className={cardClass}
    style={{background:element.backgroundColor ?? "#ffffff",color:element.textColor ?? "#202723",borderColor:dropPosition ? "#78917f" : element.borderColor ?? "#d1d5db",borderRadius:element.borderRadius ?? 8,textAlign:element.textAlign ?? "left",fontSize:element.fontSize ?? (element.type === "heading" ? 24 : 14),fontWeight:element.fontWeight ?? "normal",alignSelf:element.alignSelf === "start" ? "flex-start" : element.alignSelf === "end" ? "flex-end" : element.alignSelf === "center" ? "center" : element.alignSelf === "stretch" ? "stretch" : "auto",width:element.width === "full" ? "100%" : element.width === "half" ? "50%" : element.width === "third" ? "33.333%" : undefined,marginTop:element.marginTop ?? 0,marginBottom:element.marginBottom ?? 0,marginLeft:element.marginLeft ?? 0,marginRight:element.marginRight ?? 0,paddingTop:element.paddingTop ?? (element.type === "container" ? element.padding ?? 12 : 0),paddingBottom:element.paddingBottom ?? (element.type === "container" ? element.padding ?? 12 : 0),paddingLeft:element.paddingLeft ?? (element.type === "container" ? element.padding ?? 12 : 0),paddingRight:element.paddingRight ?? (element.type === "container" ? element.padding ?? 12 : 0)}}
  >
    <div className="mb-2 flex items-center gap-2 text-[9px] font-bold uppercase tracking-wide text-[#78917f]"><span className="rounded border border-[#dce6df] bg-white px-2 py-1 text-[10px] text-[#263b32]">⠿ Drag anywhere</span><span>{element.type}{active ? " · selected" : ""}</span></div>
    {element.type === "heading" ? <h3 className="font-semibold" style={{fontSize:element.fontSize ?? 24,fontWeight:element.fontWeight ?? "semibold"}}>{element.content}</h3> : element.type === "text" ? <p className="whitespace-pre-line" style={{fontSize:element.fontSize ?? 14,fontWeight:element.fontWeight ?? "normal"}}>{element.content}</p> : element.type === "image" ? (element.imageUrl ? <img src={element.imageUrl} alt={element.content} draggable={false} className="max-h-48 w-full rounded-lg object-cover" /> : <div className="rounded bg-gray-100 p-8 text-center text-xs">Add image URL in element settings</div>) : element.type === "button" ? <span className="inline-block rounded-lg border border-current/20 px-4 py-2 font-semibold" style={{background:element.backgroundColor ?? "#263b32",color:element.textColor ?? "#ffffff"}}>{element.content} →</span> : element.type === "container" ? <div className="rounded border border-dashed border-gray-300" style={{display:"flex",flexDirection:element.direction ?? "column",justifyContent:element.justify === "between" ? "space-between" : element.justify ?? "flex-start",alignItems:element.alignItems ?? "stretch",gap:element.gap ?? 12,padding:element.padding ?? 12,minHeight:72,background:element.backgroundColor ?? "#ffffff",color:element.textColor ?? "#202723",borderColor:element.borderColor ?? "#d1d5db",borderRadius:element.borderRadius ?? 8,textAlign:element.textAlign ?? "left"}}>
      <div className="text-xs font-semibold">{element.content}</div>
      <div
        onDragOver={event => {
          if (event.dataTransfer.types.includes("text/inner-element") || event.dataTransfer.types.includes("text/inner-type")) {
            event.preventDefault();
            event.stopPropagation();
            event.dataTransfer.dropEffect = event.dataTransfer.types.includes("text/inner-type") ? "copy" : "move";
            setDropPosition("inside");
          }
        }}
        onDrop={event => {
          event.preventDefault();
          event.stopPropagation();
          const widgetType = event.dataTransfer.getData("text/inner-type") as InnerElementType;
          if (["heading","text","image","button","container","columns"].includes(widgetType)) {
            onInsert(element.id, widgetType);
          } else {
            const dragId = event.dataTransfer.getData("text/inner-element") || event.dataTransfer.getData("text/plain");
            const sourceSectionId = event.dataTransfer.getData("text/inner-source-section") || sectionId;
            if (dragId && dragId !== element.id) onMove(dragId, element.id, "inside", sourceSectionId, sectionId);
          }
          setDropPosition(null);
        }}
        className="rounded border border-dashed border-[#9bad9f] px-3 py-3 text-center text-[10px] text-gray-500 transition hover:border-[#78917f] hover:bg-[#edf5ef]"
      >{(element.children ?? []).length === 0 ? "Drop widgets here to build this container" : "Drop here to add another widget inside this container"}</div>
      {(element.children ?? []).map(child => <InnerElementPreview key={child.id} element={child} selectedId={selectedId} onSelect={onSelect} onMove={onMove} onInsert={onInsert} sectionId={sectionId} parentId={element.id} />)}
    </div> : <div className="grid grid-cols-2 gap-2">{(element.columns ?? [[],[]]).map((column,index) => <div key={index} onDragOver={event => { if (event.dataTransfer.types.includes("text/inner-element") || event.dataTransfer.types.includes("text/inner-type")) { event.preventDefault(); event.stopPropagation(); event.dataTransfer.dropEffect = "move"; } }} onDrop={event => handleColumnDrop(event,index)} className="min-h-20 rounded border border-dashed border-gray-300 p-2 transition hover:border-[#78917f] hover:bg-[#f5f8f5]"><div className="mb-1 text-[9px] font-bold uppercase text-gray-400">Column {index+1} · drop here</div>{column.map(child => <InnerElementPreview key={child.id} element={child} selectedId={selectedId} onSelect={onSelect} onMove={onMove} onInsert={onInsert} sectionId={sectionId} parentId={element.id} parentColumnIndex={index} />)}{column.length === 0 && <div className="py-4 text-center text-[10px] text-gray-400">Drop element here</div>}</div>)}</div>}
    {dropPosition === "inside" && <div className="pointer-events-none absolute inset-x-3 bottom-2 rounded bg-[#263b32] px-2 py-1 text-center text-[9px] font-semibold text-white">Drop inside {element.type}</div>}
  </div>;
}
function PreviewBlock({ block, selected, onSelect, selectedInnerId, onInnerSelect, onInnerMove, onInnerInsert }: { block: PageBlock; selected: boolean; onSelect: () => void; selectedInnerId: string | null; onInnerSelect: (id: string) => void; onInnerMove: (dragId: string, targetId: string, position?: "before" | "after" | "inside" | "column-0" | "column-1", sourceBlockId?: string, targetBlockId?: string) => void; onInnerInsert: (parentId: string | null, type: InnerElementType, columnIndex?: number) => void }) {
  const base = "relative cursor-pointer outline outline-2 outline-offset-[-2px] transition";
  const selection = selected ? "outline-[#78917f]" : "outline-transparent hover:outline-[#b6c6ba]";
  const alignment = block.align === "center" ? "mx-auto text-center" : "text-left";
  const contentWidth = block.contentWidth === "narrow" ? "max-w-xl" : block.contentWidth === "wide" ? "max-w-6xl" : "max-w-3xl";
  const spacing = block.paddingY ?? 64;
  return <section onClick={onSelect} onDragOver={event => { if (event.dataTransfer.types.includes("text/inner-type")) { event.preventDefault(); event.stopPropagation(); event.dataTransfer.dropEffect = "copy"; } }} onDrop={event => { const type = event.dataTransfer.getData("text/inner-type") as InnerElementType; if (["heading","text","image","button","container","columns"].includes(type)) { event.preventDefault(); event.stopPropagation(); onInnerInsert(null, type); } }} className={`${base} px-7 sm:px-12`} style={{ background: block.background, color: block.textColor, paddingTop: spacing, paddingBottom: spacing }}>
    {selected && <span className="absolute right-3 top-3 rounded bg-[#263b32] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white">Selected</span>}
    <div className={`${contentWidth} ${alignment}`}>
      {(block.children ?? []).map(child => <InnerElementPreview key={child.id} element={child} selectedId={selectedInnerId} onSelect={onInnerSelect} onMove={onInnerMove} onInsert={onInnerInsert} sectionId={block.id} />)}
      {block.type === "spacer" && <div className="w-full" style={{ height: Math.max(8, Math.min(240, Number(block.body) || 32)) }} />}
      {block.type === "divider" && <div className="h-px w-full" style={{ background: block.textColor }} />}
      {block.type === "hero" && <div className="mb-3 text-[9px] font-bold uppercase tracking-[.22em] opacity-70">Versatile Flooring · Oakville & Burlington</div>}
      <h2 className="font-serif font-semibold leading-tight" style={{ fontSize: block.headingSize ?? (block.type === "hero" ? 48 : 32) }}>{block.title}</h2>
      <p className="mt-4 leading-7 opacity-85" style={{ fontSize: block.bodySize ?? 14 }}>{block.body}</p>
      {block.type === "features" && <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">{["Quality flooring options", "Helpful expert guidance", "Professional installation"].map((item) => <div key={item} className="rounded-xl border border-current/10 bg-white/60 p-4 text-xs font-semibold text-[#263b32]">{item}</div>)}</div>}
      {block.type === "faq" && <div className="mt-7 rounded-xl border border-current/15 bg-white/70 p-5 text-left"><div className="text-[10px] font-bold uppercase tracking-wider opacity-60">Question & answer</div><p className="mt-2 text-sm leading-7">{block.body}</p></div>}
      {block.type === "list" && <ul className="mx-auto mt-6 max-w-2xl space-y-3 text-left">{block.body.split("\n").filter(Boolean).map((item, index) => <li key={`${index}-${item}`} className="flex items-start gap-3 rounded-lg border border-current/10 bg-white/60 p-3 text-sm"><span className="mt-0.5 font-bold text-[#78917f]">✓</span><span>{item}</span></li>)}</ul>}
      {block.type === "gallery" && <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">{(block.imageUrls ?? "").split("\n").map((url) => url.trim()).filter((url) => url.startsWith("https://")).slice(0, 9).map((url) => <img key={url} src={url} alt={block.title} className="h-36 w-full rounded-xl object-cover" />)}</div>}
      {block.type === "video" && block.body.trim().startsWith("https://www.youtube.com/embed/") && <div className="mt-7 aspect-video overflow-hidden rounded-2xl bg-black"><iframe src={block.body.trim()} title={block.title} className="h-full w-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>}
      {block.type === "stats" && <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">{block.body.split("\n").filter(Boolean).map((line) => { const [value, label] = line.split("|"); return <div key={line} className="rounded-xl border border-current/10 bg-white/70 p-4"><div className="text-2xl font-bold">{value}</div><div className="mt-1 text-xs opacity-70">{label ?? ""}</div></div>; })}</div>}
      {block.type === "steps" && <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">{block.body.split("\n").filter(Boolean).map((line) => { const [number, label] = line.split("|"); return <div key={line} className="flex items-center gap-4 rounded-xl border border-current/10 p-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#263b32] text-sm font-bold text-white">{number}</span><span className="text-sm font-semibold">{label ?? ""}</span></div>; })}</div>}
      {block.type === "icon-grid" && <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">{block.body.split("\n").filter(Boolean).map((line) => { const [number, label] = line.split("|"); return <div key={line} className="rounded-xl border border-current/10 bg-white/70 p-5"><div className="mb-3 text-xl font-bold text-[#78917f]">✦ {number}</div><div className="text-sm font-semibold">{label ?? ""}</div></div>; })}</div>}
      {block.type === "logo-strip" && <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{block.body.split("\n").filter(Boolean).map((brand) => <span key={brand} className="rounded-lg border border-current/10 px-5 py-3 text-sm font-bold tracking-wide opacity-75">{brand}</span>)}</div>}
      {block.type === "promo-banner" && <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-current/10 bg-white/10 p-6 sm:flex-row"><p className="text-sm leading-6">{block.body}</p><span className="shrink-0 rounded-lg px-5 py-3 text-xs font-bold" style={{ background: block.buttonBackground ?? "#fff", color: block.buttonColor ?? "#263b32", borderRadius: block.radius ?? 12 }}>{block.buttonText ?? "Learn more"} →</span></div>}
      {block.type === "contact-card" && <div className="mt-7 rounded-2xl border border-current/10 bg-white/70 p-6"><p className="whitespace-pre-line text-sm leading-7">{block.body}</p></div>}
      {block.type === "trust-bar" && <div className="mt-6 flex flex-wrap justify-center gap-3">{block.body.split("\n").filter(Boolean).map((item) => <span key={item} className="rounded-full border border-current/20 px-4 py-2 text-xs font-semibold">✓ {item}</span>)}</div>}
      {block.type === "comparison" && <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">{block.body.split("\n").filter(Boolean).map((line) => { const [name, detail] = line.split("|"); return <div key={line} className="rounded-xl border border-current/10 p-5"><div className="text-base font-bold">{name}</div><div className="mt-2 text-sm leading-6 opacity-75">{detail ?? ""}</div></div>; })}</div>}
      {block.type === "notice" && <div className="mt-5 rounded-xl border border-current/15 bg-white/60 p-5 text-sm leading-7">{block.body}</div>}
      {block.type === "product-card" && <div className="mt-7 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-current/10 bg-white/70 text-left sm:grid-cols-2"><img src={block.imageUrl} alt={block.title} className="h-56 w-full object-cover"/><div className="p-5"><div className="space-y-2">{block.body.split("\\n").filter(Boolean).map((line) => { const [label, value] = line.split("|"); return <div key={line} className="text-xs"><span className="font-bold">{label}: </span><span className="opacity-75">{value ?? ""}</span></div>; })}</div></div></div>}
      {block.type === "product-grid" && <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">{block.body.split("\\n").filter(Boolean).map((line) => { const [name, detail] = line.split("|"); return <div key={line} className="rounded-xl border border-current/10 bg-white p-5"><div className="mb-5 flex h-24 items-center justify-center rounded-lg bg-[#e9e6df] text-3xl text-[#617c6c]">⌂</div><div className="font-semibold">{name}</div><p className="mt-2 text-xs leading-5 opacity-70">{detail ?? ""}</p><div className="mt-4 text-[10px] font-bold uppercase tracking-wider">Explore collection →</div></div>; })}</div>}
      {block.type === "swatches" && <div className="mt-8 flex flex-wrap justify-center gap-5">{block.body.split("\\n").filter(Boolean).map((line) => { const [name, hex] = line.split("|"); const colour = /^#[0-9a-fA-F]{6}$/.test(hex ?? "") ? hex : "#d5c2a2"; return <div key={line} className="w-24 text-center"><div className="mx-auto h-16 w-16 rounded-full border border-black/10 shadow-sm" style={{ background: colour }}/><div className="mt-2 text-xs font-semibold">{name}</div></div>; })}</div>}
      {block.type === "split" && <div className="mt-7 grid grid-cols-1 items-center gap-7 text-left sm:grid-cols-2"><img src={block.imageUrl} alt={block.title} className="h-64 w-full rounded-2xl object-cover"/><div className="text-sm leading-7 opacity-85">{block.body}</div></div>}
      {block.type === "before-after" && <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">{(block.body.split("\\n").filter((url) => url.trim().startsWith("https://")).slice(0,2)).map((url,index) => <div key={url} className="overflow-hidden rounded-xl"><img src={url.trim()} alt={index === 0 ? "Before" : "After"} className="h-56 w-full object-cover"/><div className="bg-black/70 px-4 py-2 text-left text-xs font-bold text-white">{index === 0 ? "BEFORE" : "AFTER"} · Replace with your project photos</div></div>)}</div>}
      {block.type === "benefits" && <ul className="mx-auto mt-7 max-w-2xl space-y-3 text-left">{block.body.split("\\n").filter(Boolean).map((item) => <li key={item} className="flex items-start gap-3 rounded-lg border border-current/10 bg-white/60 p-4 text-sm"><span className="font-bold text-[#78917f]">✓</span>{item}</li>)}</ul>}
      {block.type === "service-area" && <div className="mt-6 flex flex-wrap justify-center gap-3">{block.body.split("\\n").filter(Boolean).map((place) => <span key={place} className="rounded-full border border-current/20 px-5 py-2 text-sm font-semibold">{place}</span>)}</div>}
      {block.type === "feature-table" && <div className="mt-7 overflow-x-auto rounded-xl border border-current/15 text-left"><table className="w-full min-w-[560px] text-xs"><tbody>{block.body.split("\\n").filter(Boolean).map((line,index) => <tr key={line} className="border-b border-current/10">{line.split("|").map((cell,i) => i===0 ? <th key={i} className="bg-black/5 p-3 text-left font-bold">{cell}</th> : <td key={i} className="p-3">{cell}</td>)}</tr>)}</tbody></table></div>}
      {(block.type === "quote-cta" || block.type === "sample-cta") && <div className="mt-6 rounded-2xl border border-current/10 bg-white/10 p-6"><p className="text-sm leading-7">{block.body}</p></div>}
      {block.type === "room-inspiration" && <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">{block.body.split("\n").filter(Boolean).map((line) => { const [room, detail] = line.split("|"); return <div key={line} className="rounded-xl border border-current/10 bg-white/70 p-5 text-left"><div className="mb-2 text-xs font-bold uppercase tracking-wider opacity-60">{room}</div><div className="text-sm">{detail ?? ""}</div></div>; })}</div>}
      {block.type === "care-guide" && <div className="mt-7 space-y-3 text-left">{block.body.split("\n").filter(Boolean).map((line) => { const [label, detail] = line.split("|"); return <div key={line} className="flex gap-4 rounded-xl border border-current/10 bg-white/70 p-4"><span className="text-lg font-bold text-[#78917f]">✓</span><div><div className="text-sm font-bold">{label}</div><p className="mt-1 text-xs leading-5 opacity-75">{detail ?? ""}</p></div></div>; })}</div>}
      {block.type === "install-timeline" && <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">{block.body.split("\n").filter(Boolean).map((line) => { const [step, detail] = line.split("|"); return <div key={line} className="flex items-center gap-4 rounded-xl border border-current/10 bg-white/70 p-5 text-left"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#263b32] text-sm font-bold text-white">{step}</span><span className="text-sm">{detail ?? ""}</span></div>; })}</div>}
      {block.type === "material-selector" && <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">{block.body.split("\n").filter(Boolean).map((line) => { const [name, detail] = line.split("|"); return <div key={line} className="rounded-xl border border-current/10 bg-white/70 p-5 text-left"><div className="font-semibold">{name}</div><p className="mt-2 text-xs leading-5 opacity-75">{detail ?? ""}</p></div>; })}</div>}
      {block.type === "room-matrix" && <div className="mt-7 overflow-x-auto rounded-xl border border-current/15 text-left"><table className="w-full text-xs"><tbody>{block.body.split("\n").filter(Boolean).map((line) => { const [room, guidance] = line.split("|"); return <tr key={line} className="border-b border-current/10"><th className="bg-black/5 p-4 text-left">{room}</th><td className="p-4 leading-5">{guidance ?? ""}</td></tr>; })}</tbody></table></div>}
      {block.type === "faq-accordion" && <div className="mt-7 space-y-2 text-left">{block.body.split("\n").filter(Boolean).map((line) => { const [question, answer] = line.split("|"); return <details key={line} className="rounded-xl border border-current/10 bg-white/70 p-4"><summary className="cursor-pointer text-sm font-semibold">{question}</summary><p className="mt-3 text-xs leading-6 opacity-75">{answer ?? ""}</p></details>; })}</div>}
      {block.type === "caption-gallery" && <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">{(block.imageUrls ?? "").split("\n").filter((url) => url.trim().startsWith("https://")).slice(0,8).map((url,index) => <figure key={url} className="overflow-hidden rounded-xl bg-white"><img src={url.trim()} alt={block.title} className="h-32 w-full object-cover"/><figcaption className="p-3 text-left text-xs">{block.body.split("\n")[index] ?? "Flooring inspiration"}</figcaption></figure>)}</div>}
      {block.type === "prep-checklist" && <ul className="mx-auto mt-7 max-w-2xl space-y-3 text-left">{block.body.split("\n").filter(Boolean).map((item) => <li key={item} className="flex gap-3 rounded-lg border border-current/10 bg-white/70 p-4 text-sm"><span className="font-bold text-[#78917f]">□</span>{item}</li>)}</ul>}
      {block.type === "floor-anatomy" && <div className="mt-8 space-y-2 text-left">{block.body.split("\n").filter(Boolean).map((line,index) => { const [label, detail] = line.split("|"); return <div key={line} className="flex items-center gap-4 rounded-xl border border-current/10 bg-white/70 p-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#263b32] text-sm font-bold text-white">{index+1}</span><div><div className="text-sm font-bold">{label}</div><div className="mt-1 text-xs opacity-75">{detail ?? ""}</div></div></div>; })}</div>}
      {block.type === "testimonial" && <blockquote className="mt-7 rounded-2xl border border-current/10 bg-white/60 p-7 text-left"><div className="text-3xl leading-none opacity-40">“</div><p className="mt-2 text-base italic leading-8">{block.body}</p><footer className="mt-4 text-xs font-bold uppercase tracking-wider opacity-70">Versatile Flooring Customer</footer></blockquote>}
      {block.type === "image" && <img src={block.imageUrl} alt={block.title} className="mt-7 max-h-[330px] w-full rounded-xl object-cover" />}
      {(block.type === "hero" || block.type === "cta" || block.type === "button" || block.type === "promo-banner" || block.type === "contact-card" || block.type === "notice" || block.type === "product-card" || block.type === "split" || block.type === "quote-cta" || block.type === "sample-cta" || block.type === "appointment-cta") && <span className="mt-7 inline-flex rounded-md px-5 py-3 text-xs font-bold" style={{ background: block.buttonBackground ?? "#ffffff", color: block.buttonColor ?? "#263b32", borderRadius: block.radius ?? 12 }}>{block.buttonText || "Learn more"} <span className="ml-2">→</span></span>}
    </div>
  </section>;
}
