function CreateTicket() {
  return (
    <>
      <section className=" container-fluid" id="supportMain">
        <div className=" mb-5" id="aMain">
          <a
            href=""
            className="fs-4"
            style={{
              backgroundColor: "transparent",
              textDecoration: "none",
              color: "white",
              marginLeft: "120px",
            }}
          >
            Support Portal
          </a>
          <a
            href=""
            className="fs-5"
            style={{
              backgroundColor: "transparent",
              marginRight: "300px",
              color: "white",
              opacity: "0.9",
            }}
          >
            track ticket
          </a>
        </div>
        <div className="row" style={{ backgroundColor: "transparent" }}>
          <div className="col-6" style={{ color: "white" }} id="leftContant">
            <p
              className="fs-4 mb-4 "
              style={{ marginLeft: "120px", backgroundColor: "transparent" }}
            >
              Search for an answer or browse help topics to create a ticket
            </p>
            <label htmlFor="text" id="input" className="mb-5">
              <input
                type="text"
                placeholder="Eg: how do i activate F&O , why my order is getting rejected..."
                style={{
                  border: "none",
                  width: "500px",
                  color: "black",
                  backgroundColor: "white",
                  height: "40px",
                  borderRadius: "20px",
                  marginLeft: "120px",
                  paddingLeft: "20px",
                }}
              />
            </label>
            <div id="leftLast">
              <a
                href=""
                style={{
                  color: "white",
                  backgroundColor: "transparent",
                  marginLeft: "120px",
                  width: "200px",
                  fontSize: "18px",
                }}
              >
                Track account opening{" "}
              </a>
              <a
                href=""
                style={{
                  color: "white",
                  backgroundColor: "transparent",
                  width: "220px",
                  fontSize: "18px",
                }}
              >
                Track segment activation
              </a>
              <a
                href=""
                style={{
                  color: "white",
                  backgroundColor: "transparent",
                  width: "200px",
                  fontSize: "18px",
                }}
              >
                Intraday margins
              </a>
            </div>
            <a
              href=""
              style={{
                color: "white",
                backgroundColor: "transparent",
                width: "200px",
                fontSize: "18px",
                marginLeft: "120px",
              }}
            >
              {" "}
              Kite user manual
            </a>
          </div>
          <div className="col-6" style={{ backgroundColor: "transparent" }}>
            <h1
              style={{
                backgroundColor: "transparent",
                color: "white",
                fontSize: "25px",
                marginTop: "50px",
              }}
            >
              Featured
            </h1>
            <ol style={{ backgroundColor: "transparent", color: "white" }}>
              <li style={{ backgroundColor: "transparent", marginTop: "30px" }}>
                <a
                  href=""
                  style={{
                    backgroundColor: "transparent",
                    color: "white",
                    fontSize: "20px",
                  }}
                >
                  Quarterly Settlement of Funds - July 2025
                </a>
              </li>
              <li style={{ backgroundColor: "transparent", marginTop: "20px" }}>
                <a
                  href=""
                  style={{
                    backgroundColor: "transparent",
                    color: "white",
                    fontSize: "20px",
                    marginRight: "200px",
                  }}
                >
                  Exclusion of F&O contracts on 8 securities from August 29,
                  2025
                </a>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

export default CreateTicket;
