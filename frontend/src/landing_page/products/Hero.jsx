import React from "react";

const Hero = () => {
  return (
    <div className="container border-bottom mt-5">
      <div className="text-center  p-3 ">
        <h1 className="mt-5">Zerodha Products</h1>
        <h3 className="text-muted mt-3 fs-4">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mt-3 mb-5"> Check out our investment offerings →</p>
        <a href="" style={{ textDecoration: "none" }}>
          investment offerings
          <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  );
};

export default Hero;
