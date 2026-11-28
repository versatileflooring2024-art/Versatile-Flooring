const reviewsLink = "https://www.google.com/maps?q=1144+Speers+Rd+Unit+2,+Oakville,+ON+L6L+2X4";

export default function ReviewsGtaSection() {
  return (
    <div className="reviews_gta_section afclr">
      <div className="wrapper">
        <div className="reviews_gta_section_inner afclr">
          <div className="heading_title heading_title_bold afclr">
            <h2>Reviews For Versatile Flooring</h2>
          </div>
          <div className="sub_heading_title">
            <h3>
              {"Average customer rating: "}
              <span>5/5</span>
            </h3>
            <h4>
              <a href={reviewsLink} target="_blank">
                (64 reviews)
              </a>
            </h4>
          </div>
          <div className="review_section">
            <div className="review_section_inner afclr">
              <div className="review_outer_box">
                <div className="review_bar_item">
                  <div className="review_bar_score">
                    <div className="star_sc_in">
                      <img src="/images/star-icon.svg" alt="star" />
                    </div>
                    <div className="star_sc_ct">
                      <p>Star score</p>
                      <h2>98%</h2>
                    </div>
                  </div>
                </div>
                <div className="review_bar_item">
                  <div className="revi_progress_outer revi_progress_reng_l">
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Average Rating</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Recency</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Reputation</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Responsiveness</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="review_bar_item">
                  <div className="revi_progress_outer revi_progress_reng_r">
                    <div className="revi_progress_bar_out">
                      <div className="review_rating_mon">
                        <p>
                          <b>{"Reviews by rating "}</b>
                          (past 12 months)
                        </p>
                      </div>
                    </div>
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Great</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Average</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                    <div className="revi_progress_bar_out">
                      <div className="progress_bar_ct">
                        <p>Poor</p>
                      </div>
                      <div className="progress_bar_re">
                        <div className="progr_bar_org" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
