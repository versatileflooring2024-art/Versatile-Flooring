import EstimateForm from "../EstimateForm";

export default function BannerSectionSection2() {
  return (
    <div className="banner_section banner_section_bottom afclr" id="banner__bottom">
      <div className="wrapper afclr">
        <div className="banner_details">
          <div className="banner_form heading_title heading_title_form">
            <h2 className="for__pc">
              Begin Your Versatile Flooring Journey With A Complimentary Estimate
            </h2>
            <div className="banner_form_inner">
              <div id="hubspot-form-bottom" className="hubspot-form-target">
                <EstimateForm idPrefix="bottom" />
              </div>
            </div>
          </div>
          <div className="banner_details_txt_outer">
            <div className="banner_details_txt heading_title paragraph__p">
              <h2>Get $350 worth of Fittes products</h2>
              <p>
                Now's the time to transform your home with stunning new floors installed by the
                experts at Versatile Flooring. Schedule your free in-home consultation today and
                receive $350 worth of Fittes products with your new flooring order over $5,000.
              </p>
              <p>
                <span>*Offer is only applicable for qualifying orders</span>
              </p>
              <div className="call__details">
                <a href="tel:+12892420798">(289) 242-0798</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
