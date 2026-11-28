export default function HeaderSection() {
  return (
    <div className="header_section afclr">
      <div className="wrapper afclr">
        <div className="header_inner afclr">
          <div className="header_logo">
            <span>
              <a href="/" className="site__logo_link">
                <img src="/images/logo.png" />
              </a>
            </span>
          </div>
          <div className="header_info_outer">
            <div className="header_info header_contact f_for__pc">
              <a href="tel:+12892420798">(289) 242-0798</a>
            </div>
            <div className="header_info">
              <div className="request__btn afclr">
                <a href="tel:+12892420798" className="unique_site_btn">
                  Call Experts
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
