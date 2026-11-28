const mapsLink =
  "https://www.google.com/maps/dir//%F0%9D%90%95%F0%9D%90%84%F0%9D%90%91%F0%9D%90%92%F0%9D%90%80%F0%9D%90%93%F0%9D%90%88%F0%9D%90%8B%F0%9D%90%84+%F0%9D%90%85%F0%9D%90%8B%F0%9D%90%8E%F0%9D%90%8E%F0%9D%90%91%F0%9D%90%88%F0%9D%90%8D%F0%9D%90%86,+1144+Speers+Rd+Unit+2,+Oakville,+ON+L6L+2X4/@43.7059584,-79.8195712,14z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x882b5d05c5a0f097:0xc14f02740fb3f45f!2m2!1d-79.7062672!2d43.4291884?hl=en&authuser=0&entry=ttu&g_ep=EgoyMDI2MDIyMi4wIKXMDSoASAFQAw%3D%3D";

export default function AwardStripSection() {
  return (
    <section
      className="elementor-section elementor-top-section elementor-element elementor-element-3a54009 elementor-section-full_width elementor-section-height-default elementor-section-height-default award_strip_section"
      data-id="3a54009"
      data-element_type="section"
      data-settings={'{"background_background":"classic"}'}
    >
      <div className="elementor-container elementor-column-gap-narrow award_strip_inner">
        <div
          className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-bfe9a53"
          data-id="bfe9a53"
          data-element_type="column"
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-6f64fbd elementor-widget elementor-widget-image"
              data-id="6f64fbd"
              data-element_type="widget"
              data-widget_type="image.default"
            >
              <div className="elementor-widget-container">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                  <img
                    width="408"
                    height="134"
                    src="/images/asw.webp"
                    className="attachment-medium_large size-medium_large wp-image-15397"
                    alt=""
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-6dd84b7"
          data-id="6dd84b7"
          data-element_type="column"
        >
          <div className="elementor-widget-wrap elementor-element-populated">
            <div
              className="elementor-element elementor-element-a41ba34 elementor-widget elementor-widget-image"
              data-id="a41ba34"
              data-element_type="widget"
              data-widget_type="image.default"
            >
              <div className="elementor-widget-container">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                  <img
                    width="482"
                    height="116"
                    src="/images/aa.webp"
                    className="attachment-large size-large wp-image-10678"
                    alt=""
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
