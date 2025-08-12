import { Link } from "react-router-dom";



export default function Price() {
  return (
    <>
      <div className="container vh-100 d-flex align-items-center">
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <h1>Unbeatable pricing</h1>
          <p
            style={{ marginLeft: "90px", marginTop: "30px", fontSize: "20px" }}
          >
            Experience premium features at the most competitive pricing in the
            industry. Transparent, affordable, and designed for long-term value.
            That’s what unbeatable really means.
          </p>
          <br />
         <Link to="/Pricing" style={{ textDecoration: "none"}}>
          <a href="#" style={{ textDecoration: "none", fontSize: "20px" }}>
            see pricing <i class="fa-solid fa-arrow-right"></i>
          </a></Link>
        </div>
        <div
          className="col-md-6 text-center mb-4 mb-md-0 mx-5"
          style={{ display: "flex", width: "100px" }}
        >
          <img src="pricing-eq.svg" alt="" className=" position-relative" />
          <p
            style={{
              width: "auto",
              marginTop: "80px",
              paddingRight: "50px",
              marginRight: "50px",
              fontSize: "12px",
              paddingLeft: "0",
            }}
          >
            Free account opening
          </p>
          {/* <img src="pricing-eq (1).svg" alt="" />
                <span style={{width:"100px", marginTop:"80px", paddingRight:"60px", marginRight:"20px", fontSize:"12px", paddingLeft:"0"}}>Free equity delivery
                  and direct mutual funds
                </span> */}
          <img src="other-trades.svg" alt="" />
          <span
            style={{
              width: "70px",
              marginTop: "100px",
              paddingRight: "60px",
              marginRight: "20px",
              fontSize: "12px",
              paddingLeft: "0",
            }}
          >
            Intraday and,F&O
          </span>
        </div>
      </div>
    </>
  );
}
