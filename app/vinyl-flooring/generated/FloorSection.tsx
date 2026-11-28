export default function FloorSection() {
  return (
    <div className="floor_section afclr">
      <div className="wrapper">
        <div className="floor_section_inner afclr">
          <div className="floor__left afclr">
            <div className="heading_title floor_info_pc afclr">
              <h2>What Would You Like Your New Floor To Do For You?</h2>
            </div>
            <div className="floor_info_left_in  afclr">
              <img src="/images/floor_image.jpg" />
            </div>
          </div>
          <div className="floor__right afclr">
            <div className="floor_info_right_in paragraph__p listing_item afclr">
              <div className="heading_title floor_info_tab afclr">
                <h2>What Would You Like Your New Floor To Do For You?</h2>
              </div>
              <ul>
                <li>Elevate your living space*</li>
                <li>Transform rooms into iconic masterpieces of modern luxury</li>
                <li>Increase the lifetime value of your property</li>
                <li>
                  {"Make your home "}
                  <span>look</span>
                  {" and "}
                  <span>feel</span>
                  {" like a peaceful oasis"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
