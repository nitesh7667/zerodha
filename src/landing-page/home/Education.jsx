import React from "react";

export default function Education() {
  return (
    <>
      <div
        className="container vh-100 d-flex align-items-center "
        style={{ marginTop: "-300px" }}
      >
        <div className="row w-100 align-items-center">
          <div>
            <a href="https://zerodha.com/varsity/">
              <img src="index-education.svg" alt="" />
            </a>
          </div>
        </div>
        <div className="col-md-6 text-center mb-4 mb-md-0 mx-5">
          <h1>Free and open market education</h1>
          <p
            style={{
              marginLeft: "0",
              fontSize: "20px",
              marginTop: "30px",
              marginBottom: "30px",
            }}
          >
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="https://zerodha.com/varsity/" style={{ textDecoration: "none", fontSize: "20px" }}>
            Varsity<i class="fa-solid fa-arrow-right"></i>
          </a>

          <p
            style={{
              marginLeft: "0",
              fontSize: "20px",
              marginTop: "30px",
              marginBottom: "30px",
            }}
          >
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="https://tradingqna.com/" style={{ textDecoration: "none", fontSize: "20px" }}>
            TradingQ&n<i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </>
  );
}
