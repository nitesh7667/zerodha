import { Link } from "react-router-dom";


function UniverseOfProduct() {
  return (
    <>
      <div className="container">
        <div className="row">
          <p
            className="text-center fs-4 "
            style={{ marginTop: "150px", marginBottom: "150px" }}
          >
            Want to know more about our technology stack? Check out the{" "}
            <a href="https://zerodha.tech/" className="text-decoration-none">
              Zerodha.tech
            </a>{" "}
            blog.
          </p>
        </div>
        <div className="row text-center ">
          <h1 className="mb-4">The Zerodha Universe</h1>
          <p className="mb-5">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
        <div className="row">
          <div className="col-4">
            <a href="https://www.zerodhafundhouse.com/" className="text-decoration-none m-5">
              <img
                src="zerodhafundhouse.png"
                alt=""
                className="m-5 mb-3"
                style={{ height: "60px", width: "200px" }}
              />
              <p
                style={{
                  marginLeft: "100px",
                  marginRight: "80px",
                  color: "black",
                  textAlign: "start",
                  opacity:"0.7"
                }}
              >
                Our asset management venture that is creating simple and
                transparent index funds to help you save for your goals.
              </p>
            </a>
          </div>
          <div className="col-4">
            <a href="https://sensibull.com/" className="text-decoration-none m-5">
              <img
                src="sensibull-logo.svg"
                alt=""
                className="m-5 mb-3"
                style={{ height: "60px", width: "200px" }}
              />
              <p
                style={{
                  marginLeft: "100px",
                  marginRight: "80px",
                  color: "black",
                  textAlign: "start",
                  opacity:"0.7"
                }}
              >
                Options trading platform that lets you create strategies,
                analyze positions, and examine data points like open interest,
                FII/DII, and more.
              </p>
            </a>
          </div>
          <div className="col-4">
            <a href="https://www.tijorifinance.com/ideas-dashboard/" className="text-decoration-none m-5">
              <img
                src="tijori.svg"
                alt=""
                className="m-5 mb-3"
                style={{ height: "60px", width: "200px" }}
              />
              <p
                style={{
                  marginLeft: "100px",
                  marginRight: "80px",
                  color: "black",
                  textAlign: "start",
                  opacity:"0.7"
                }}
              >
                Investment research platform that offers detailed insights on
                stocks, sectors, supply chains, and more.
              </p>
            </a>
          </div>

          <div className="col-4 ">
            <a href="https://www.streak.tech/home" className="text-decoration-none m-5 ">
              <img
                src="streak-logo.png"
                alt=""
                className="m-5 mb-3"
                style={{ height: "60px", width: "200px" }}
              />
              <p
                style={{
                  marginLeft: "100px",
                  marginRight: "80px",
                  color: "black",
                  textAlign: "start",
                  opacity:"0.7"
                }}
              >
                Systematic trading platform that allows you to create and
                backtest strategies without coding.
              </p>
            </a>
          </div>
          <div className="col-4">
            <a href="https://smallcase.zerodha.com/" className="text-decoration-none m-5">
              <img
                src="smallcase-logo.png"
                alt=""
                className="m-5 mb-3"
                style={{ height: "60px", width: "200px" }}
              />
              <p
                style={{
                  marginLeft: "100px",
                  marginRight: "80px",
                  color: "black",
                  textAlign: "start",
                  opacity:"0.7"
                }}
              >
                Thematic investing platform that helps you invest in diversified
                baskets of stocks on ETFs.
              </p>
            </a>
          </div>
          <div className="col-4">
            <a href="https://joinditto.in/" className="text-decoration-none m-5">
              <img
                src="ditto-logo.png"
                alt=""
                className="m-5 mb-3"
                style={{ height: "60px", width: "200px" }}
              />
              <p
                style={{
                  marginLeft: "100px",
                  marginRight: "80px",
                  color: "black",
                  textAlign: "start",
                  opacity:"0.7"
                }}
              >
                Personalized advice on life and health insurance. No spam and no
                mis-selling. Sign up for free
              </p>
            </a>
          </div>
        </div>
        <div className="container">
            <div className="row text-center m-5">
              <Link to="/SignUp">
               <button
            className="btn btn-primary px-4 py-2 mx-auto "
            style={{ width: "160px", height: "50px", marginLeft: "100px" }}
          >
            sign up for free
          </button>
              </Link>
         
          </div>
        </div>
      </div>
    </>
  );
}

export default UniverseOfProduct;
