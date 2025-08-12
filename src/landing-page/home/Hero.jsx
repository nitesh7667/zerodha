import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
      <div className="d-grid justify-content-center align-items-center vh-100  text-center">
        <img
          src="landing.png"
          alt="landing page"
          className="img-fluid mb-4"
          style={{
            maxHeight: "400px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
           marginTop:"80px"}}
        />
        <h1 className="mb-2 fw-bold fs-9">Invest in everything</h1>
        <p className="mb-1 fs-5">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <Link to="/SignUp">
        <button
          className="btn btn-primary px-4 py-2 mx-auto "
          style={{ width: "160px", height: "50px", marginLeft: "100px" }}
        >
          sign up for free
        </button>
        </Link>
      </div>
      <div
        className="container vh-100 d-flex align-items-center "
        style={{ marginTop: "80px" }}
      >
        <div className="row w-100 align-items-center">
          <div className="col-md-6 text-md-start ps-md-5">
            <h1
              style={{
                marginBottom: "50px",
                opacity: "0.85",
                marginTop: "40px",
              }}
            >
              Trust with confidence
            </h1>
            <h2 style={{ marginBottom: "20px", opacity: "0.8" }}>
              Customer-first always
            </h2>
            <p style={{ marginRight: "90px" }}>
              That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh
              crores of equity investments and contribute to 15% of daily retail
              exchange volumes in India.
            </p>

            <h2 style={{ marginBottom: "20px", opacity: "0.8" }}>
              No spam or gimmicks
            </h2>
            <p style={{ marginRight: "90px" }}>
              No gimmicks, spam, "gamification", or annoying push notifications.
              High quality apps that you use at your pace, the way you like. Our
              philosophies.
            </p>

            <h2 style={{ marginBottom: "20px", opacity: "0.8" }}>
              The Zerodha universe
            </h2>
            <p style={{ marginRight: "90px" }}>
              Not just an app, but a whole ecosystem. Our investments in 30+
              fintech startups offer you tailored services specific to your
              needs.
            </p>

            <h2 style={{ marginBottom: "20px", opacity: "0.8" }}>
              Do better with money
            </h2>
            <p style={{ marginRight: "90px" }}>
              With initiatives like Nudge and Kill Switch, we don't just
              facilitate transactions, but actively help you do better with your
              money.
            </p>
          </div>
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <Link to="/Product"><img
                src="ecosystem.png"
                alt="product image"
                className="img-fluid"
              /></Link>

            
            <Link to="/Product" style={{textDecoration: "none",}}>
            <a 
             href="#"
              style={{
                textDecoration: "none",
                fontSize: "20px",
                marginRight: "40px",
              }}
            >
              explore our product <i class="fa-solid fa-arrow-right"></i>
            </a>
            </Link>
             

            <a href="https://kite-demo.zerodha.com/dashboard" style={{ textDecoration: "none", fontSize: "20px" }}>
              try kito demo <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="row w-100 align-items-center">
            <img
              src="press-logos.png"
              alt="review image"
              className="mx-auto"
              style={{
                width: "650px",
                marginTop: "60px",
                height: "60px",
                cursor: "pointer",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
