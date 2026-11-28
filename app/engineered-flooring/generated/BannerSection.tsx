const brandLogos = [
  { src: "/images/brand-logo-1.webp", alt: "Versatile brand logo 1" },
  { src: "/images/brand-logo-2.webp", alt: "Versatile brand logo 2" },
  { src: "/images/brand-logo-3.webp", alt: "DV brand logo" },
  { src: "/images/brand-logo-4.webp", alt: "Taiga brand logo" },
  { src: "/images/brand-logo-5.webp", alt: "Versatile brand logo 5" },
  { src: "/images/brand-logo-6.webp", alt: "Versatile brand logo 6" },
  { src: "/images/brand-5.png", alt: "Versatile partner brand logo" },
  { src: "/images/brand-logo-8.webp", alt: "1867 brand logo" },
  { src: "/images/brand-logo-9.webp", alt: "Floordi brand logo" },
  { src: "/images/brand-logo-10.webp", alt: "Mont Royal brand logo" },
  { src: "/images/brand-logo-11.webp", alt: "Polyflor brand logo" },
];

export default function BannerSection() {
  return (
    <div className="banner_section banner_section_top afclr">
      <div className="afclr">
        <div className="wrapper afclr">
          <div className="banner_details">
            <div className="banner_form">
              <div className="form_bottom__details">
                <div
                  className="elementor-image-carousel-wrapper swiper brand_logo_swiper"
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Featured brand logos"
                >
                  <div className="elementor-image-carousel swiper-wrapper" aria-live="polite">
                    {[...brandLogos, ...brandLogos].map((logo, index) => (
                      <div
                        className="swiper-slide"
                        role="group"
                        aria-roledescription="slide"
                        aria-hidden={index >= brandLogos.length ? true : undefined}
                        key={`${logo.src}-${index}`}
                      >
                        <figure className="swiper-slide-inner">
                          <img className="swiper-slide-image" src={logo.src} alt={logo.alt} />
                        </figure>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="banner_text f_heading_h3 f_heading_h33">
              <h3 className="banner_heading_bold">Oakville's Five Star Flooring Company</h3>
              <h3>
                {"Call "}
                <span>
                  <a href="tel:+12892420798">(289) 242-0798</a>
                </span>
                {" now to book your no-obligation appointment."}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
