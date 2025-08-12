export default function Hero() {
  return (
    <>
      <div className="container text-center">
        <h2 style={{ paddingTop: "180px", opacity: "0.9" }}>
          We pioneered the discount broking model in India.
        </h2>
        <h2 style={{ opacity: "0.9", paddingBottom: "100px" }}>
          Now, we are breaking ground with our technology.
        </h2>
        <hr />
      </div>
      <div className="row mt-5 m-5 mb-5 align-items-center text-muted">
        <div className="col-md-6" style={{ marginTop: "100px" }}>
          <p
            style={{
              marginRight: "90px",
              marginLeft: "100px",
              fontSize: "20px",
            }}
          >
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier.
          </p>
          <p
            style={{
              marginRight: "90px",
              marginLeft: "100px",
              fontSize: "20px",
            }}
          >
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>
          <p
            style={{
              marginRight: "90px",
              marginLeft: "100px",
              fontSize: "20px",
            }}
          >
            Over 1.6+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </p>
        </div>

        <div className="col-md-6">
          <p style={{ marginRight: "200px", fontSize: "20px" }}>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p style={{ marginRight: "200px", fontSize: "20px" }}>
            <a href="https://rainmatter.com/" style={{ textDecoration: "none" }}>
              Rainmatter
            </a>{" "}
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets.
          </p>
          <p style={{ marginRight: "200px", fontSize: "20px" }}>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our{" "}
            <a href="https://zerodha.com/z-connect/" style={{ textDecoration: "none" }}>
              blog
            </a>{" "}
            or see what the media is{" "}
            <a href="https://zerodha.com/media" style={{ textDecoration: "none" }}>
              saying about
            </a>
            ,us or learn more about our business and product{" "}
            <a href="https://zerodha.com/about/philosophy/" style={{ textDecoration: "none" }}>
              philosophies.
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
