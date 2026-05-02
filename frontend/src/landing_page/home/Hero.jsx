import React from "react";

const Hero = () => {
  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-md-10 col-lg-8">
          <img
            src="media/images/homeHero.png"
            alt="Hero"
            className="img-fluid mb-4 rounded"
          />
        </div>
        <div className="col-12">
          <h1 className="mt-3 fw-bold">Invest in everything</h1>
          <p className="lead">
            Online platform to invest in stocks, derivatives, mutual funds, and
            more
          </p>
        </div>
        <div className="col-12">
          <button className="btn btn-primary btn-lg px-5 mt-3">
            Signup Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
