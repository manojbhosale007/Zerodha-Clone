import React from "react";

const Education = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0 order-md-1">
          <img
            src="media/images/education.svg"
            alt="Education"
            className="img-fluid"
            style={{ maxWidth: "70%" }}
          />
        </div>

        <div className="col-12 col-md-6 order-md-2">
          <h1 className="mb-4 fs-2 fw-bold">Free and open market education</h1>

          <div className="mb-4">
            <p className="text-muted">
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="#" className="text-decoration-none fw-semibold">
              Varsity{" "}
              <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
            </a>
          </div>

          <div>
            <p className="text-muted">
              TradingQ&A, the most active trading and investment community in
              India for all your market-related queries.
            </p>
            <a href="#" className="text-decoration-none fw-semibold">
              TradingQ&A{" "}
              <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
