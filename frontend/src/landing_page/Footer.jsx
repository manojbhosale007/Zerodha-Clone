import React from "react";

const Footer = () => {
  return (
    <footer className="bg-light border-top mt-5">
      <div className="container py-5">
        <div className="row">
          <div className="col-12 col-md-3 mb-4 mb-md-0">
            <img
              src="media/images/logo.svg"
              alt="Logo"
              className="img-fluid w-50 mb-3"
            />
            <p className="small text-muted mb-0">
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. <br />
              All rights reserved.
            </p>
          </div>

          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">Company</h6>
            <ul className="list-unstyled">
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Referral programme
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Zerodha.tech
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Press & media
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-muted d-block">
                  Zerodha cares (CSR)
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Support portal
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Z-Connect blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  List of charges
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-muted d-block">
                  Downloads & resources
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3">Account</h6>
            <ul className="list-unstyled">
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Open an account
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-muted d-block mb-2"
                >
                  Fund transfer
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-muted d-block">
                  60 day challenge
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 text-muted small">
          <p>
            Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID.
          </p>
          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day..."
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
