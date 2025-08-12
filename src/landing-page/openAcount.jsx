import { Link } from "react-router-dom"

export default function OpenAccount () {
    return(
        <>
        <div className="d-grid justify-content-center align-items-center text-center">
             <h1 className="mb-2 fw-bold fs-9" style={{opacity:"0.8", fontWeight:"0"}}>Open a Zerodha account</h1>
        <p className="mb-1 fs-5" style={{marginTop:"40px", marginBottom:"30px", opacity:"0.8"}}>
         Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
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
        </>
    )
}