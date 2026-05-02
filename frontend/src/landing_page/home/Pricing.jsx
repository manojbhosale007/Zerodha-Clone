import React from "react";

const Pricing = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-5 mb-4 mb-md-0">
          <h1 className="mb-3 fs-2 fw-bold">Unbeatable pricing</h1>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="#" className="text-decoration-none fw-semibold">
            See Pricing{" "}
            <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
          </a>
        </div>

        <div className="col-12 col-md-7">
          <div className="row text-center g-3">
            <div className="col-12 col-sm-6">
              <div className="p-4 border rounded shadow-sm h-100">
                <h1 className="mb-3">₹0</h1>
                <p className="mb-0">
                  Free equity delivery <br />& direct mutual funds
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="p-4 border rounded shadow-sm h-100">
                <h1 className="mb-3">₹20</h1>
                <p className="mb-0">Intraday & F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
