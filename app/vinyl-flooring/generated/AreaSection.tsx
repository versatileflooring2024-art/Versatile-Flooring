const mapSrc =
  "https://www.google.com/maps?q=1144+Speers+Rd+Unit+2,+Oakville,+ON+L6L+2X4&output=embed";

export default function AreaSection() {
  return (
    <div className="area_section afclr">
      <div className="wrapper">
        <div className="heading_title heading_title_bold afclr">
          <h2>Proudly Serving the Greater Metropolitan Toronto Area</h2>
        </div>
        <div className="sub_title afclr">
          <h3>Give us a call today!</h3>
        </div>
        <div className="area_section_inner afclr">
          <div className="area_section_info afclr">
            <h2>
              <a href="tel:+12892420798">{" (289) 242-0798 "}</a>
            </h2>
            <div className="paragraph__p afclr">
              <span>{"2-1144, Speers Rd, Oakville, ON, L6L 2X4, Canada"}</span>
            </div>
            <div className="area_location_section">
              <div className="area_location__info">
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="450"
                  style={{ border: "0" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
