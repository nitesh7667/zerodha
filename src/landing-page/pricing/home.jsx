export default function Home() {
  return (
    <>
      <div className="container pt-5 text-center">
        <h1 style={{ paddingTop: "100px", fontSize: "50px", opacity: "0.85" }}>
          Charges
        </h1>
        <p className="text-muted" style={{ fontSize: "25px" }}>
          List of all charges and taxes
        </p>
      </div>
      <div className="container">
        <div
          className="row"
          style={{ marginTop: "200px", marginBottom: "100px" }}
        >
          <div className="col-4">
            <img
              src="pricing-eq.svg"
              alt=""
              style={{ height: "200px", marginLeft: "50px" }}
            />
            <h2 style={{ marginLeft: "30px" }}>Free equity delivery</h2>
            <p
              className="mt-4 text-muted"
              style={{ fontSize: "18px", marginRight: "50px" }}
            >
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.
            </p>
          </div>

          <div className="col-4">
            <img
              src="other-trades.svg"
              alt=""
              style={{ height: "200px", marginLeft: "50px" }}
            />
            <h2 style={{ marginLeft: "10px" }}>Intraday and F&O trades</h2>
            <p
              className="mt-4 text-muted"
              style={{ fontSize: "18px", marginRight: "50px" }}
            >
              Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades
            </p>
          </div>

          <div className="col-4">
            <img
              src="pricing-eq.svg"
              alt=""
              style={{ height: "200px", marginLeft: "50px" }}
            />
            <h2 style={{ marginLeft: "30px" }}>Free direct MF</h2>
            <p
              className="mt-4 text-muted"
              style={{ fontSize: "18px", marginRight: "50px" }}
            >
              All direct mutual fund investments are absolutely free — ₹ 0
              commissions & DP charges.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
