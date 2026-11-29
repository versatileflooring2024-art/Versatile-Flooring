"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";

type SwiperOptions = ConstructorParameters<typeof Swiper>[1];

const swipers: { selector: string; options: Record<string, unknown> }[] = [
  {
    selector: ".client_swiper",
    options: {
      slidesPerView: 5,
      spaceBetween: 20,
      speed: 1000,
      autoplay: { enabled: true, delay: 5000 },
      loop: true,
      navigation: { nextEl: ".pp_swiper_next", prevEl: ".pp_swiper_prev" },
      breakpoints: {
        1280: { slidesPerView: 5, spaceBetween: 15 },
        993: { slidesPerView: 4, spaceBetween: 15 },
        768: { slidesPerView: 3, spaceBetween: 15 },
        640: { slidesPerView: 3, spaceBetween: 15 },
        480: { slidesPerView: 3.5, spaceBetween: 15 },
        320: { slidesPerView: 2.5, spaceBetween: 10 },
      },
    },
  },
  {
    selector: ".service_swiper",
    options: {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: { nextEl: ".swiper_next", prevEl: ".swiper_prev" },
      breakpoints: {
        1100: { slidesPerView: 4, spaceBetweenSlides: 20 },
        993: { slidesPerView: 3, spaceBetweenSlides: 100 },
        768: { slidesPerView: 2, spaceBetweenSlides: 50 },
      },
    },
  },
  {
    selector: ".products_swiper",
    options: {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: { nextEl: ".p_swiper_next", prevEl: ".p_swiper_prev" },
      breakpoints: {
        1100: { slidesPerView: 4, spaceBetweenSlides: 20 },
        993: { slidesPerView: 3, spaceBetweenSlides: 100 },
        768: { slidesPerView: 2, spaceBetweenSlides: 50 },
      },
    },
  },
  {
    selector: ".reviews-swiper",
    options: {
      autoHeight: true,
      slidesPerView: 1,
      spaceBetween: 0,
      autoplay: { enabled: true, delay: 6000 },
      loop: true,
      navigation: { nextEl: ".reviews-next", prevEl: ".reviews-prev" },
    },
  },
  {
    selector: ".products_swiper_one",
    options: {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: ".p_swiper_next_one",
        prevEl: ".p_swiper_prev_one",
      },
      breakpoints: {
        1100: { slidesPerView: 4, spaceBetweenSlides: 20 },
        993: { slidesPerView: 3, spaceBetweenSlides: 100 },
        768: { slidesPerView: 2, spaceBetweenSlides: 50 },
      },
    },
  },
  {
    selector: ".products_swiper_two",
    options: {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: ".p_swiper_next_two",
        prevEl: ".p_swiper_prev_two",
      },
      breakpoints: {
        1100: { slidesPerView: 4, spaceBetweenSlides: 20 },
        993: { slidesPerView: 3, spaceBetweenSlides: 100 },
        768: { slidesPerView: 2, spaceBetweenSlides: 50 },
      },
    },
  },
  {
    selector: ".products_swiper_three",
    options: {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: ".p_swiper_next_three",
        prevEl: ".p_swiper_prev_three",
      },
      breakpoints: {
        1100: { slidesPerView: 4, spaceBetweenSlides: 20 },
        993: { slidesPerView: 3, spaceBetweenSlides: 100 },
        768: { slidesPerView: 2, spaceBetweenSlides: 50 },
      },
    },
  },
  {
    selector: ".products_swiper_four",
    options: {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: ".p_swiper_next_four",
        prevEl: ".p_swiper_prev_four",
      },
      breakpoints: {
        1100: { slidesPerView: 4, spaceBetweenSlides: 20 },
        993: { slidesPerView: 3, spaceBetweenSlides: 100 },
        768: { slidesPerView: 2, spaceBetweenSlides: 50 },
      },
    },
  },
];

function setupTabs() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>(".service_tab_section"));
  sections.forEach((section) => {
    section.style.display = "none";
  });
  if (sections[0]) sections[0].style.display = "block";

  document.querySelectorAll(".service_tab ul li").forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      document
        .querySelectorAll(".service_tab ul li")
        .forEach((tab) => tab.classList.remove("active_service"));
      item.classList.add("active_service");
      sections.forEach((section) => {
        section.style.display = "none";
      });
      const target = item.querySelector("a")?.getAttribute("href");
      if (target) {
        const section = document.querySelector<HTMLElement>(target);
        if (section) section.style.display = "block";
      }
    });
  });
}

function setupImageSwap() {
  document.addEventListener("click", (event) => {
    const trigger = (event.target as Element | null)?.closest(
      ".navigation_right a, .navigation_left a",
    );
    if (!trigger) return;
    event.preventDefault();
    trigger.closest(".img_box_src")?.classList.toggle("active");
  });
}

function setupEqualHeights() {
  const equalizeItems = (items: HTMLElement[]) => {
    if (!items.length) return;
    items.forEach((item) => {
      item.style.height = "auto";
    });
    const tallest = Math.max(...items.map((item) => item.offsetHeight));
    items.forEach((item) => {
      item.style.height = `${tallest}px`;
    });
  };

  const equalize = () => {
    equalizeItems(Array.from(document.querySelectorAll<HTMLElement>(".latest_customers_inner_b")));
    equalizeItems(
      Array.from(
        document.querySelectorAll<HTMLElement>(
          ".our_services_info .img_entry_content:not(.products_title_hh)",
        ),
      ),
    );

    const productTitleGroups = new Map<Element | null, HTMLElement[]>();
    document.querySelectorAll<HTMLElement>(".products_title_hh").forEach((item) => {
      const group = item.closest(".product_swiper_container") ?? item.closest(".swiper-wrapper");
      const items = productTitleGroups.get(group) ?? [];
      items.push(item);
      productTitleGroups.set(group, items);
    });
    productTitleGroups.forEach((items) => equalizeItems(items));
  };

  equalize();
  window.addEventListener("resize", equalize);
  return () => window.removeEventListener("resize", equalize);
}

function setupSectionAnimations() {
  const root = document.querySelector<HTMLElement>(".vf-animate-root");
  if (!root) {
    return () => {};
  }

  const items = Array.from(root.children) as HTMLElement[];
  root.classList.add("vf-animate-ready");
  void root.offsetHeight;

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) => items.indexOf(a.target as HTMLElement) - items.indexOf(b.target as HTMLElement),
        )
        .forEach((entry, index) => {
          const item = entry.target as HTMLElement;
          item.style.transitionDelay = `${index * 80}ms`;
          item.classList.add("vf-in-view");
          observer.unobserve(item);
        });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
  );

  items.forEach((item) => observer.observe(item));

  return () => {
    observer.disconnect();
    root.classList.remove("vf-animate-ready");
    items.forEach((item) => {
      item.classList.remove("vf-in-view");
      item.style.transitionDelay = "";
    });
  };
}

export default function SiteInteractions() {
  useEffect(() => {
    const instances = swipers.flatMap(({ selector, options }) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element) return [];
      return [
        new Swiper(element, {
          ...options,
          modules: [Navigation, Autoplay],
        } as SwiperOptions),
      ];
    });

    setupTabs();
    setupImageSwap();
    const removeEqualHeights = setupEqualHeights();
    const removeSectionAnimations = setupSectionAnimations();

    return () => {
      removeSectionAnimations();
      removeEqualHeights();
      instances.forEach((instance) => instance.destroy(true, true));
    };
  }, []);

  return null;
}
