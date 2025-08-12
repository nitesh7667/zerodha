function Hero() {
  return (
    <>
      <div
        className="row  mb-5 m-4 align-items-center text-muted text-center overflow-x-hidden  mt-0"
      >
        <h1 style={{ paddingTop: "120px" }}>Zerodha Products</h1>
        <h3 className="fs-5 mt-4">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mt-4 fs-5 " style={{marginBottom:"120px"}}>
          Check out our{" "}
          <a href="https://zerodha.com/investments" style={{ textDecoration: "none",}}>
            {" "}
            investment offerings <i class="fa-solid fa-arrow-right"></i>{" "}
          </a>{" "}
        </p>
        <hr />
      </div>
    </>
  );
}

export default Hero;
