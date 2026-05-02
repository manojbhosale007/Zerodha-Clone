import React from "react";

const Universe = () => {
  const platforms = [
    {
      img: "media/images/smallcaseLogo.png",
      text: "Thematic investment platform",
    },
    { img: "media/images/goldenpiLogo.png", text: "Bond investment platform" },
    { img: "media/images/sensibullLogo.svg", text: "Options trading platform" },
    {
      img: "media/images/dittoLogo.png",
      text: "Insurance made simple",
      width: "35%",
    },
    {
      img: "media/images/streakLogo.png",
      text: "Algorithmic trading simplified",
      width: "35%",
    },
    {
      img: "media/images/smallcaseLogo.png",
      text: "Curated stock baskets",
      width: "35%",
    },
  ];

  return (
    <div className="container mt-5">
      {/* Heading */}
      <div className="text-center mb-4">
        <h1>The Zerodha Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Grid */}
      <div className="row text-center">
        {platforms.map((platform, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 p-3 mt-4">
            <img
              src={platform.img}
              alt="platform logo"
              className="img-fluid mb-2"
              style={{ maxWidth: platform.width || "60%" }}
            />
            <p className="small text-muted">{platform.text}</p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-4 mb-5">
        <button className="btn btn-primary fs-5 px-4">Signup Now</button>
      </div>
    </div>
  );
};

export default Universe;
