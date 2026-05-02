import React from "react";

const LeftSection = ({
  imageURL,
  ProductName,
  ProductDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img src={imageURL} alt={ProductName} className="img-fluid" />
        </div>

        <div className="col-12 col-md-6 p-3 p-md-5">
          <h1 className="mb-3">{ProductName}</h1>
          <p className="text-muted">{ProductDescription}</p>

          <div className="mb-4">
            <a href={tryDemo} className="btn btn-primary me-3">
              Try Demo
            </a>
            <a href={learnMore} className="btn btn-outline-secondary">
              Learn More
            </a>
          </div>

          <div className="d-flex flex-wrap gap-3">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                className="img-fluid"
                style={{ maxWidth: "150px" }}
              />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appStoreBadge.svg"
                alt="App Store"
                className="img-fluid"
                style={{ maxWidth: "150px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSection;
