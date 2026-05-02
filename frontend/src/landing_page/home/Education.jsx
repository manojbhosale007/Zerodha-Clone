import React from "react";

const Education = () => {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src="media/images/education.svg"
            alt="Education"
            className="img-fluid"
            style={{ maxWidth: "70%" }}
          />
        </div>

        <div className="col-12 col-md-6">
          <h1 className="mb-3 fs-2 fw-bold">Free and open market education</h1>
          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="#"
            className="text-decoration-none fw-semibold d-inline-block mb-4"
          >
            Varsity{" "}
            <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
          </a>

          <p className="text-muted mt-3">
            TradingQ&A, the most active trading and investment community in
            India for all your market-related queries.
          </p>
          <a
            href="#"
            className="text-decoration-none fw-semibold d-inline-block"
          >
            TradingQ&A{" "}
            <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Education;
