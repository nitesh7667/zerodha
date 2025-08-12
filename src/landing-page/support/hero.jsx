function Hero() {
  return (
    <>
      <div className="container">
        <h1 className="mt-5 mb-3  text-muted fs-3">To create a ticket, select a relevant topic</h1>
        <div className="row">
          <div className="col-4 mt-5 ml-5">
            <a
              href=""
              style={{
                color: "black",
                textDecoration: "none",
                fontSize: "20px",
              }}
            >
              {" "}
              <i
                class="fa fa-plus-circle"
                style={{ paddingRight: "10px" }}
              ></i>{" "}
              Account Opening
            </a>
            <div className="d-grid mt-3" style={{marginLeft:"30px",}}>
                <a href="" className="text-decoration-none mb-2"> Resident individual</a>
                 <a href="" className="text-decoration-none mb-2">Minor</a>
                 <a href="" className="text-decoration-none mb-2">Non Resident Indian (NRI)</a>
                 <a href="" className="text-decoration-none mb-2">Company, Partnership, HUF and LLP</a>
                 <a href="" className="text-decoration-none mb-2">Glossary</a>
            </div>
          </div>
          <div className="col-4 mt-5">
             <a
              href=""
              style={{
                color: "black",
                textDecoration: "none",
                fontSize: "20px",
              }}
            >
              {" "}
              <i
                 class="fa-regular fa-user"
                style={{ paddingRight: "10px" }}
              ></i>{" "}
               Your Zerodha Account
            </a>
            <div className="d-grid mt-3" style={{marginLeft:"30px",}}>
                <a href="" className="text-decoration-none mb-2"> Your Profile</a>
                 <a href="" className="text-decoration-none mb-2">Account modification</a>
                 <a href="" className="text-decoration-none mb-2">Client Master Report (CMR) and Depository Participant (DP)</a>
                 <a href="" className="text-decoration-none mb-2">Nomination</a>
                 <a href="" className="text-decoration-none mb-2">Transfer and conversion of securities</a>
            </div>
          
          </div>
          <div className="col-4 mt-5">
             <a
              href=""
              style={{
                color: "black",
                textDecoration: "none",
                fontSize: "20px",
              }}
            >
              {" "}
              <i
                class="fa-solid fa-chart-simple"
                style={{ paddingRight: "10px" }}
              ></i>{" "}
              Kite
            </a>
            <div className="d-grid mt-3" style={{marginLeft:"30px",}}>
                <a href="" className="text-decoration-none mb-2"> IPO</a>
                 <a href="" className="text-decoration-none mb-2">Trading FAQs</a>
                 <a href="" className="text-decoration-none mb-2">Margin Trading Facility (MTF) and Margins</a>
                 <a href="" className="text-decoration-none mb-2">Charts and orders</a>
                 <a href="" className="text-decoration-none mb-2">Alerts and Nudges</a>
                  <a href="" className="text-decoration-none mb-2">General</a>
            </div>
          
          </div>
        </div>


         <div className="row">
          <div className="col-4 mt-5 ml-5" style={{marginBottom:"100px"}}>
            <a
              href=""
              style={{
                color: "black",
                textDecoration: "none",
                fontSize: "20px",
              }}
            >
              {" "}
              <i
                class="fa-regular fa-credit-card"
                style={{ paddingRight: "10px" }}
              ></i>{" "}
            Funds
            </a>
            <div className="d-grid mt-3" style={{marginLeft:"30px",}}>
                <a href="" className="text-decoration-none mb-2">Add money</a>
                 <a href="" className="text-decoration-none mb-2">Withdraw money</a>
                 <a href="" className="text-decoration-none mb-2">Add bank accounts</a>
                 <a href="" className="text-decoration-none mb-2">eMandates</a>
            </div>
          </div>
          <div className="col-4 mt-5">
             <a
              href=""
              style={{
                color: "black",
                textDecoration: "none",
                fontSize: "20px",
              }}
            >
              {" "}
              <i
                class="fa-solid fa-at"
                style={{ paddingRight: "10px" }}
              ></i>{" "}
              Account Opening
            </a>
            <div className="d-grid mt-3" style={{marginLeft:"30px",}}>
                <a href="" className="text-decoration-none mb-2">Portfolio</a>
                 <a href="" className="text-decoration-none mb-2">Corporate actions</a>
                 <a href="" className="text-decoration-none mb-2">Funds statement</a>
                 <a href="" className="text-decoration-none mb-2">Reports</a>
                 <a href="" className="text-decoration-none mb-2">Profile</a>
                 <a href="" className="text-decoration-none mb-2">Segments</a>
            </div>
          
          </div>
          <div className="col-4 mt-5">
             <a
              href=""
              style={{
                color: "black",
                textDecoration: "none",
                fontSize: "20px",
              }}
            >
              {" "}
              <i
                class="fa-solid fa-rotate-left"
                style={{ paddingRight: "10px" }}
              ></i>{" "}
               Coin
            </a>
            <div className="d-grid mt-3" style={{marginLeft:"30px",}}>
                <a href="" className="text-decoration-none mb-2"> Mutual funds</a>
                 <a href="" className="text-decoration-none mb-2">National Pension Scheme (NPS)</a>
                 <a href="" className="text-decoration-none mb-2">Fixed Deposit (FD)</a>
                 <a href="" className="text-decoration-none mb-2">Features on Coin</a>
                 <a href="" className="text-decoration-none mb-2">Payments and Orders</a>
                 <a href="" className="text-decoration-none mb-2">General</a>
            </div>
          
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
